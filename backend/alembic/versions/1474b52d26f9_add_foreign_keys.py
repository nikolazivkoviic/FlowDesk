"""Add foreign keys

Revision ID: 1474b52d26f9
Revises: 
Create Date: 2026-08-29 16:52:05.872277

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '1474b52d26f9'
down_revision: Union[str, Sequence[str], None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""

    op.create_foreign_key(
        "fk_projects_owner_id_users",
        "projects",
        "users",
        ["owner_id"],
        ["id"]
    )

    op.alter_column(
        "tasks",
        "assigned_id",
        new_column_name="assigned_to",
        existing_type=sa.Integer(),
        existing_nullable=True
    )

    op.create_foreign_key(
        "fk_tasks_project_id_projects",
        "tasks",
        "projects",
        ["project_id"],
        ["id"]
    )

    op.create_foreign_key(
        "fk_tasks_assigned_to_users",
        "tasks",
        "users",
        ["assigned_to"],
        ["id"]
    )


def downgrade() -> None:
    """Downgrade schema."""

    op.drop_constraint(
        "fk_tasks_assigned_to_users",
        "tasks",
        type_="foreignkey"
    )

    op.drop_constraint(
        "fk_tasks_project_id_projects",
        "tasks",
        type_="foreignkey"
    )

    op.alter_column(
        "tasks",
        "assigned_to",
        new_column_name="assigned_id",
        existing_type=sa.Integer(),
        existing_nullable=True
    )

    op.drop_constraint(
        "fk_projects_owner_id_users",
        "projects",
        type_="foreignkey"
    )
