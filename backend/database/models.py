from datetime import datetime
from sqlalchemy import String, Integer, Float, Boolean, DateTime, ForeignKey, Text, JSON
from sqlalchemy.orm import Mapped, mapped_column, relationship
from backend.database.db import Base

class UserModel(Base):
    __tablename__ = "users"
    
    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True, nullable=False)
    hashed_password: Mapped[str] = mapped_column(String(255), nullable=False)
    full_name: Mapped[str] = mapped_column(String(255), nullable=False)
    role: Mapped[str] = mapped_column(String(50), nullable=False) # Admin, Plant Manager, etc.
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)

class AssetModel(Base):
    __tablename__ = "assets"
    
    id: Mapped[str] = mapped_column(String(100), primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    type: Mapped[str] = mapped_column(String(100), nullable=False)
    location: Mapped[str] = mapped_column(String(100), nullable=False)
    installation_date: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    status: Mapped[str] = mapped_column(String(50), default="nominal") # nominal, warning, critical
    health_score: Mapped[float] = mapped_column(Float, default=100.0)
    
    records = relationship("MaintenanceRecordModel", back_populates="asset")

class DocumentModel(Base):
    __tablename__ = "documents"
    
    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    filename: Mapped[str] = mapped_column(String(255), nullable=False)
    file_type: Mapped[str] = mapped_column(String(50), nullable=False)
    storage_path: Mapped[str] = mapped_column(String(500), nullable=False)
    processed: Mapped[bool] = mapped_column(Boolean, default=False)
    uploaded_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

class MaintenanceRecordModel(Base):
    __tablename__ = "maintenance_records"
    
    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    asset_id: Mapped[str] = mapped_column(String(100), ForeignKey("assets.id"), nullable=False)
    technician_id: Mapped[int] = mapped_column(Integer, ForeignKey("users.id"), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=False)
    execution_date: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    cost: Mapped[float] = mapped_column(Float, nullable=False)
    downtime_hours: Mapped[float] = mapped_column(Float, nullable=False)
    
    asset = relationship("AssetModel", back_populates="records")

class InspectionModel(Base):
    __tablename__ = "inspections"
    
    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    asset_id: Mapped[str] = mapped_column(String(100), ForeignKey("assets.id"), nullable=False)
    inspector_id: Mapped[int] = mapped_column(Integer, ForeignKey("users.id"), nullable=False)
    parameters_checked: Mapped[dict] = mapped_column(JSON, nullable=False)
    compliance_passed: Mapped[bool] = mapped_column(Boolean, default=True)
    timestamp: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

class IncidentModel(Base):
    __tablename__ = "incidents"
    
    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    asset_id: Mapped[str] = mapped_column(String(100), ForeignKey("assets.id"), nullable=False)
    severity: Mapped[str] = mapped_column(String(50), nullable=False) # Low, Medium, High, Critical
    root_cause_summary: Mapped[str] = mapped_column(Text, nullable=True)
    occurred_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

class AlertModel(Base):
    __tablename__ = "alerts"
    
    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    asset_id: Mapped[str] = mapped_column(String(100), ForeignKey("assets.id"), nullable=False)
    severity: Mapped[str] = mapped_column(String(50), nullable=False)
    message: Mapped[str] = mapped_column(String(500), nullable=False)
    is_resolved: Mapped[bool] = mapped_column(Boolean, default=False)
    timestamp: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

class RecommendationModel(Base):
    __tablename__ = "recommendations"
    
    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    asset_id: Mapped[str] = mapped_column(String(100), ForeignKey("assets.id"), nullable=False)
    agent_source: Mapped[str] = mapped_column(String(100), nullable=False) # Maintenance, Compliance, Lessons
    actionable_text: Mapped[str] = mapped_column(Text, nullable=False)
    confidence_score: Mapped[float] = mapped_column(Float, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)