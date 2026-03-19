from enum import Enum
from typing import Dict, List, Optional
from datetime import datetime

from pydantic import BaseModel, Field

# ─── Enums ───────────────────────────────────────────────────────────────

class ContractStatus(str, Enum):
    UPLOADING = "uploading"
    PROCESSING = "processing"
    READY = "ready"
    FAILED = "failed"


class RiskLevel(str, Enum):
    HIGH = "high"
    MEDIUM = "medium"
    LOW = "low"


# ─── API Schemas ─────────────────────────────────────────────────────────

class ContractUploadResponse(BaseModel):
    id: str
    filename: str
    status: ContractStatus
    message: str


class EntityExtraction(BaseModel):
    label: str
    text: str
    start: int
    end: int
    score: float


class ClauseClassification(BaseModel):
    clause_type: str
    text: str
    score: float
    risk_level: RiskLevel
    risk_explanation: Optional[str] = None
    page_number: Optional[int] = None


class ContractAnalysisResult(BaseModel):
    id: str
    filename: str
    upload_date: datetime
    status: ContractStatus
    entities: List[EntityExtraction] = []
    clauses: List[ClauseClassification] = []
    error_message: Optional[str] = None


class SearchQuery(BaseModel):
    query: str
    top_k: int = 5
    contract_ids: Optional[List[str]] = None


class SearchResult(BaseModel):
    contract_id: str
    filename: str
    clause_type: str
    text: str
    similarity_score: float

class SearchResponse(BaseModel):
    results: List[SearchResult]
    query_time_ms: float
