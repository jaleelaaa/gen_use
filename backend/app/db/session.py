"""
Database session management.
"""

from typing import AsyncGenerator, Generator
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, Session
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession, async_sessionmaker
from app.db.base import Base
from app.core.config import settings

# Create async engine
engine = create_async_engine(
    settings.DATABASE_URL,
    echo=settings.DEBUG,
    future=True,
    pool_pre_ping=True,
    pool_size=10,
    max_overflow=20,
)

# Create synchronous engine for Celery tasks (optional - requires psycopg2)
# Convert asyncpg URL to psycopg2 URL for synchronous connections
try:
    sync_database_url = settings.DATABASE_URL.replace('postgresql+asyncpg://', 'postgresql+psycopg2://')
    sync_engine = create_engine(
        sync_database_url,
        echo=settings.DEBUG,
        pool_pre_ping=True,
        pool_size=10,
        max_overflow=20,
    )
    # Create synchronous session factory for Celery tasks
    SyncSessionLocal = sessionmaker(
        sync_engine,
        class_=Session,
        expire_on_commit=False,
    )
except Exception as e:
    # psycopg2 not available - Celery tasks won't work but API will
    print(f"Warning: Could not create sync engine for Celery: {e}")
    sync_engine = None
    SyncSessionLocal = None

# Create async session factory
AsyncSessionLocal = async_sessionmaker(
    engine,
    class_=AsyncSession,
    expire_on_commit=False,
)


async def get_db() -> AsyncGenerator[AsyncSession, None]:
    """Dependency to get database session."""
    async with AsyncSessionLocal() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise
        finally:
            await session.close()


async def init_db():
    """Initialize database tables."""
    async with engine.begin() as conn:
        # Import all models to ensure they're registered
        from app.models import (
            tenant, user, permission, inventory,
            circulation, acquisition, course, audit
        )

        # Create tables
        await conn.run_sync(Base.metadata.create_all)


def get_sync_session() -> Generator[Session, None, None]:
    """Get a synchronous database session for use in Celery tasks."""
    session = SyncSessionLocal()
    try:
        yield session
        session.commit()
    except Exception:
        session.rollback()
        raise
    finally:
        session.close()


async def close_db():
    """Close database connections."""
    await engine.dispose()
