from typing import List, Optional
from sqlalchemy.future import select
from sqlalchemy.ext.asyncio import AsyncSession
from backend.database.models import AssetModel, AlertModel, RecommendationModel

class AssetRepository:
    def __init__(self, db: AsyncSession):
        self.db = db
        
    async def get_all(self) -> List[AssetModel]:
        result = await self.db.execute(select(AssetModel))
        return list(result.scalars().all())

    async def get_by_id(self, asset_id: str) -> Optional[AssetModel]:
        result = await self.db.execute(select(AssetModel).where(AssetModel.id == asset_id))
        return result.scalar_one_or_none()

    async def upsert_asset(self, asset: AssetModel) -> AssetModel:
        self.db.add(asset)
        await self.db.flush()
        return asset

class AlertRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_active_alerts(self) -> List[AlertModel]:
        result = await self.db.execute(select(AlertModel).where(AlertModel.is_resolved == False))
        return list(result.scalars().all())

class RecommendationRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_latest(self, limit: int = 10) -> List[RecommendationModel]:
        result = await self.db.execute(
            select(RecommendationModel)
            .order_by(RecommendationModel.created_at.desc())
            .limit(limit)
        )
        return list(result.scalars().all())