from sqlalchemy import inspect, text
from sqlmodel import SQLModel, Session, create_engine

from app.config import settings

database_url = settings.database_url
# Name the driver explicitly: SQLAlchemy 2.1 changed the default for plain
# "postgresql://" URLs from psycopg2 (which we install) to psycopg 3.
for prefix in ("postgres://", "postgresql://"):
    if database_url.startswith(prefix):
        database_url = database_url.replace(prefix, "postgresql+psycopg2://", 1)
        break

connect_args = {"check_same_thread": False} if database_url.startswith("sqlite") else {}
engine = create_engine(database_url, connect_args=connect_args)


def _add_missing_columns() -> None:
    """Lightweight auto-migration: add any new nullable columns to existing tables.

    No Alembic is set up yet, so this covers additive schema changes (e.g. a new
    optional field) without wiping persisted data.
    """
    inspector = inspect(engine)
    preparer = engine.dialect.identifier_preparer
    with engine.connect() as conn:
        for table_name, table in SQLModel.metadata.tables.items():
            if not inspector.has_table(table_name):
                continue
            existing_columns = {col["name"] for col in inspector.get_columns(table_name)}
            for column in table.columns:
                if column.name not in existing_columns:
                    col_type = column.type.compile(engine.dialect)
                    quoted_table = preparer.quote(table_name)
                    quoted_column = preparer.quote(column.name)
                    conn.execute(
                        text(f"ALTER TABLE {quoted_table} ADD COLUMN {quoted_column} {col_type}")
                    )
        conn.commit()


def create_db_and_tables() -> None:
    SQLModel.metadata.create_all(engine)
    _add_missing_columns()


def get_session():
    with Session(engine) as session:
        yield session
