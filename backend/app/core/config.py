"""
LexScan Application Configuration
Centralized settings management via pydantic-settings.
"""
from functools import lru_cache
from pathlib import Path
from typing import List, Optional
try:
    from pydantic import field_validator, AnyHttpUrl
except ImportError:
    from pydantic import validator as field_validator, AnyHttpUrl

try:
    from pydantic_settings import BaseSettings, SettingsConfigDict
except ImportError:
    from pydantic import BaseSettings, Extra
    # Fallback to keep it running in older v1 environments
    SettingsConfigDict = None


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
    )

    # ─── App ─────────────────────────────────────────────────────────────────
    APP_NAME: str = "LexScan"
    APP_VERSION: str = "1.0.0"
    APP_DESCRIPTION: str = "Intelligent Contract Analysis & Clause Classification System"
    DEBUG: bool = False
    ENVIRONMENT: str = "production"  # development | production | testing

    # ─── Server ──────────────────────────────────────────────────────────────
    HOST: str = "0.0.0.0"
    PORT: int = 8000
    WORKERS: int = 4
    API_V1_PREFIX: str = "/api/v1"

    # ─── Security ────────────────────────────────────────────────────────────
    SECRET_KEY: str = "your-super-secret-key-change-in-production-please"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24  # 24 hours

    # ─── CORS ────────────────────────────────────────────────────────────────
    ALLOWED_ORIGINS: List[str] = [
        "http://localhost:3000",
        "http://localhost:5173",
    ]

    @field_validator("ALLOWED_ORIGINS", mode="before")
    @classmethod
    def parse_origins(cls, v):
        if isinstance(v, str):
            return [origin.strip() for origin in v.split(",")]
        return v

    # ─── Database ────────────────────────────────────────────────────────────
    DATABASE_URL: str = "postgresql+asyncpg://lexscan:lexscan@localhost:5432/lexscan_db"
    DATABASE_URL_SYNC: str = "postgresql://lexscan:lexscan@localhost:5432/lexscan_db"
    DB_POOL_SIZE: int = 10
    DB_MAX_OVERFLOW: int = 20

    # ─── Redis & Celery ──────────────────────────────────────────────────────
    REDIS_URL: str = "redis://localhost:6379/0"
    CELERY_BROKER_URL: str = "redis://localhost:6379/0"
    CELERY_RESULT_BACKEND: str = "redis://localhost:6379/1"

    # ─── File Storage ────────────────────────────────────────────────────────
    UPLOAD_DIR: Path = Path("data/uploads")
    PROCESSED_DIR: Path = Path("data/processed")
    MODELS_DIR: Path = Path("data/models")
    MAX_UPLOAD_SIZE_MB: int = 50

    # ─── OCR ─────────────────────────────────────────────────────────────────
    TESSERACT_CMD: str = "tesseract"
    OCR_DPI: int = 300
    OCR_LANGUAGE: str = "eng"

    # ─── NLP Models ──────────────────────────────────────────────────────────
    SPACY_MODEL: str = "en_core_web_sm"

    # Legal NER model (HuggingFace hub ID or local path)
    NER_MODEL: str = "nlpaueb/legal-bert-base-uncased"
    NER_MODEL_PATH: Optional[str] = None  # override with fine-tuned local model

    # Clause classifier model
    CLASSIFIER_MODEL: str = "roberta-base"
    CLASSIFIER_MODEL_PATH: Optional[str] = None

    # Sentence embeddings for vector search
    EMBEDDING_MODEL: str = "sentence-transformers/all-mpnet-base-v2"

    # QA model
    QA_MODEL: str = "deepset/roberta-base-squad2"

    # ─── FAISS ───────────────────────────────────────────────────────────────
    FAISS_INDEX_PATH: Path = Path("data/faiss/contracts.index")
    FAISS_DIMENSION: int = 768
    SEARCH_TOP_K: int = 10

    # ─── Risk Scoring ────────────────────────────────────────────────────────
    RISK_HIGH_THRESHOLD: float = 0.7
    RISK_MEDIUM_THRESHOLD: float = 0.4

    # ─── MLflow ──────────────────────────────────────────────────────────────
    MLFLOW_TRACKING_URI: str = "http://localhost:5000"
    MLFLOW_EXPERIMENT_NAME: str = "lexscan-clause-classifier"

    # ─── Logging ─────────────────────────────────────────────────────────────
    LOG_LEVEL: str = "INFO"
    LOG_FORMAT: str = "json"  # json | text

    # ─── Clause Types ────────────────────────────────────────────────────────
    CUAD_CLAUSE_TYPES: List[str] = [
        "Document Name",
        "Parties",
        "Agreement Date",
        "Effective Date",
        "Expiration Date",
        "Renewal Term",
        "Notice Period to Terminate Renewal",
        "Governing Law",
        "Most Favored Nation",
        "Non-Compete",
        "Exclusivity",
        "No-Solicit of Customers",
        "Competitive Restriction Exception",
        "No-Solicit of Employees",
        "Non-Disparagement",
        "Termination for Convenience",
        "ROFR/ROFO/ROFN",
        "Change of Control",
        "Anti-Assignment",
        "Revenue/Profit Sharing",
        "Price Restrictions",
        "Minimum Commitment",
        "Volume Restriction",
        "IP Ownership Assignment",
        "Joint IP Ownership",
        "License Grant",
        "Non-Transferable License",
        "Affiliate IP License-Licensor",
        "Affiliate IP License-Licensee",
        "Unlimited/All-You-Can-Eat License",
        "Irrevocable or Perpetual License",
        "Source Code Escrow",
        "Post-Termination Services",
        "Audit Rights",
        "Uncapped Liability",
        "Cap on Liability",
        "Liquidated Damages",
        "Warranty Duration",
        "Insurance",
        "Covenant Not to Sue",
        "Third Party Beneficiary",
    ]


@lru_cache()
def get_settings() -> Settings:
    """Return cached Settings instance."""
    return Settings()


settings = get_settings()
