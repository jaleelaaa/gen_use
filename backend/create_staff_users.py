"""
Create additional staff users for FOLIO LMS.

Creates three staff users with appropriate roles:
- librarian (Librarian role)
- circulation (Circulation Staff role)
- cataloger (Cataloger role)
"""

import asyncio
import uuid
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.session import AsyncSessionLocal
from app.models.user import User
from app.models.permission import Role
from app.models.tenant import Tenant
from app.core.security import get_password_hash


async def create_staff_users():
    """Create additional staff users with roles."""
    async with AsyncSessionLocal() as db:
        try:
            # Get default tenant
            result = await db.execute(select(Tenant).where(Tenant.code == "default"))
            default_tenant = result.scalar_one_or_none()

            if not default_tenant:
                print("[ERROR] Default tenant not found!")
                return

            print(f"[INFO] Using tenant: {default_tenant.name} ({default_tenant.id})")

            # Get roles
            result = await db.execute(
                select(Role).where(Role.tenant_id == default_tenant.id)
            )
            roles = {role.name: role for role in result.scalars().all()}

            if not roles:
                print("[ERROR] No roles found! Please run seed_roles first.")
                return

            print(f"[INFO] Found {len(roles)} roles")

            # Define users to create
            staff_users = [
                {
                    "username": "librarian",
                    "email": "librarian@default.folio",
                    "password": "Librarian@123",
                    "first_name": "Library",
                    "last_name": "Manager",
                    "role": "librarian",
                },
                {
                    "username": "circulation",
                    "email": "circulation@default.folio",
                    "password": "Circulation@123",
                    "first_name": "Circulation",
                    "last_name": "Desk",
                    "role": "circulation_staff",
                },
                {
                    "username": "cataloger",
                    "email": "cataloger@default.folio",
                    "password": "Cataloger@123",
                    "first_name": "Catalog",
                    "last_name": "Specialist",
                    "role": "cataloger",
                },
            ]

            created_count = 0

            for user_data in staff_users:
                # Check if user already exists
                result = await db.execute(
                    select(User).where(
                        User.username == user_data["username"],
                        User.tenant_id == default_tenant.id
                    )
                )
                existing_user = result.scalar_one_or_none()

                if existing_user:
                    print(f"[SKIP] User '{user_data['username']}' already exists")
                    continue

                # Create new user
                new_user = User(
                    id=uuid.uuid4(),
                    username=user_data["username"],
                    email=user_data["email"],
                    hashed_password=get_password_hash(user_data["password"]),
                    active=True,
                    user_type="staff",
                    tenant_id=default_tenant.id,
                    personal={
                        "firstName": user_data["first_name"],
                        "lastName": user_data["last_name"],
                        "email": user_data["email"],
                    },
                )

                # Assign role
                role_name = user_data["role"]
                if role_name in roles:
                    new_user.roles.append(roles[role_name])
                    db.add(new_user)
                    await db.flush()
                    print(f"[CREATE] User '{user_data['username']}' created with role '{role_name}'")
                    created_count += 1
                else:
                    print(f"[ERROR] Role '{role_name}' not found for user '{user_data['username']}'")

            if created_count > 0:
                await db.commit()
                print(f"\n[SUCCESS] Created {created_count} staff user(s)")
            else:
                print(f"\n[INFO] No new users created")

            # Display all users
            result = await db.execute(
                select(User).where(User.tenant_id == default_tenant.id).order_by(User.username)
            )
            all_users = result.scalars().all()

            print(f"\n{'='*60}")
            print("ALL USERS IN SYSTEM:")
            print(f"{'='*60}")
            for user in all_users:
                role_names = [r.display_name for r in user.roles]
                roles_str = ", ".join(role_names) if role_names else "No roles"
                print(f"  • {user.username:15} ({user.user_type:6}) - {roles_str}")
            print(f"{'='*60}\n")

        except Exception as e:
            print(f"[ERROR] Failed to create users: {e}")
            await db.rollback()
            raise


if __name__ == "__main__":
    print("\n" + "="*60)
    print("CREATING ADDITIONAL STAFF USERS")
    print("="*60 + "\n")
    asyncio.run(create_staff_users())
    print("="*60)
    print("DONE")
    print("="*60 + "\n")
