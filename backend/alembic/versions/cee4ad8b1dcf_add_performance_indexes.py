"""add_performance_indexes

Revision ID: cee4ad8b1dcf
Revises: 40bee24ed2c9
Create Date: 2025-11-04 00:42:27.527415

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'cee4ad8b1dcf'
down_revision: Union[str, None] = '40bee24ed2c9'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Add performance indexes for critical query patterns."""

    # Priority 1: Critical Indexes

    # 1. Overdue loans - MOST CRITICAL for daily operations
    # Optimizes: WHERE tenant_id = ? AND status = 'open' AND due_date < NOW()
    op.create_index(
        'idx_loans_tenant_status_due',
        'loans',
        ['tenant_id', 'status', 'due_date'],
        postgresql_where=sa.text("status IN ('OPEN'::loanstatus, 'OVERDUE'::loanstatus)")
    )

    # 2. Request queue queries
    # Optimizes: WHERE tenant_id = ? AND item_id = ? AND status = 'open'
    op.create_index(
        'idx_requests_tenant_item_status',
        'requests',
        ['tenant_id', 'item_id', 'status']
    )

    # 3. Audit log time-range queries
    # Optimizes: WHERE tenant_id = ? AND timestamp > ? ORDER BY timestamp DESC
    op.create_index(
        'idx_audit_logs_tenant_timestamp',
        'audit_logs',
        ['tenant_id', sa.text('timestamp DESC')]
    )

    # Priority 2: Important Indexes

    # 4. Active users by tenant
    # Optimizes: WHERE tenant_id = ? AND active = true
    op.create_index(
        'idx_users_tenant_active',
        'users',
        ['tenant_id', 'active'],
        postgresql_where=sa.text('active = true')
    )

    # 5. Discoverable instances for catalog
    # Optimizes: WHERE tenant_id = ? AND discovery_suppress = false
    op.create_index(
        'idx_instances_tenant_discovery',
        'instances',
        ['tenant_id', 'discovery_suppress'],
        postgresql_where=sa.text('discovery_suppress = false')
    )

    # 6. User barcode lookup for checkout
    # Optimizes: WHERE tenant_id = ? AND barcode = ?
    op.create_index(
        'idx_users_tenant_barcode',
        'users',
        ['tenant_id', 'barcode']
    )

    # Priority 3: Optional Performance Tuning

    # 7. Return date for circulation reports
    # Optimizes: WHERE return_date IS NOT NULL AND return_date > ?
    op.create_index(
        'idx_loans_return_date',
        'loans',
        ['return_date'],
        postgresql_where=sa.text('return_date IS NOT NULL')
    )

    # 8. Request history queries
    # Optimizes: ORDER BY request_date
    op.create_index(
        'idx_requests_request_date',
        'requests',
        ['request_date']
    )


def downgrade() -> None:
    """Remove performance indexes."""

    # Drop indexes in reverse order
    op.drop_index('idx_requests_request_date', table_name='requests')
    op.drop_index('idx_loans_return_date', table_name='loans')
    op.drop_index('idx_users_tenant_barcode', table_name='users')
    op.drop_index('idx_instances_tenant_discovery', table_name='instances')
    op.drop_index('idx_users_tenant_active', table_name='users')
    op.drop_index('idx_audit_logs_tenant_timestamp', table_name='audit_logs')
    op.drop_index('idx_requests_tenant_item_status', table_name='requests')
    op.drop_index('idx_loans_tenant_status_due', table_name='loans')
