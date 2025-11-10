"""
Cache service using Redis.
"""

import json
from typing import Optional, Any, Callable, Awaitable
import redis.asyncio as redis
from app.core.config import settings


class CacheService:
    """Redis cache service with enhanced caching patterns."""

    def __init__(self):
        self.redis = redis.from_url(settings.REDIS_URL, decode_responses=True)

    async def get(self, key: str) -> Optional[Any]:
        """Get value from cache."""
        try:
            value = await self.redis.get(key)
            if value:
                return json.loads(value)
        except:
            pass
        return None

    async def set(self, key: str, value: Any, expire: int = 3600) -> bool:
        """Set value in cache with expiration (TTL in seconds)."""
        try:
            await self.redis.setex(key, expire, json.dumps(value, default=str))
            return True
        except:
            return False

    async def delete(self, key: str) -> bool:
        """Delete key from cache."""
        try:
            await self.redis.delete(key)
            return True
        except:
            return False

    async def get_or_set(
        self,
        key: str,
        factory: Callable[[], Awaitable[Any]],
        expire: int = 3600
    ) -> Any:
        """
        Get value from cache or compute using factory function and cache it.

        Args:
            key: Cache key
            factory: Async function that computes the value if cache misses
            expire: TTL in seconds (default 1 hour)

        Returns:
            Cached value or freshly computed value
        """
        # Try to get from cache first
        value = await self.get(key)
        if value is not None:
            return value

        # Cache miss - compute value
        value = await factory()

        # Cache the computed value
        await self.set(key, value, expire)

        return value

    async def delete_pattern(self, pattern: str) -> int:
        """
        Delete all keys matching a pattern.

        Args:
            pattern: Redis key pattern (e.g., "user_permissions:*")

        Returns:
            Number of keys deleted
        """
        try:
            keys = []
            async for key in self.redis.scan_iter(match=pattern):
                keys.append(key)

            if keys:
                return await self.redis.delete(*keys)
            return 0
        except:
            return 0

    async def exists(self, key: str) -> bool:
        """Check if key exists in cache."""
        try:
            return await self.redis.exists(key) > 0
        except:
            return False

    async def get_ttl(self, key: str) -> int:
        """Get remaining TTL for a key in seconds (-1 if no expiry, -2 if not found)."""
        try:
            return await self.redis.ttl(key)
        except:
            return -2

    async def close(self):
        """Close Redis connection."""
        await self.redis.close()
