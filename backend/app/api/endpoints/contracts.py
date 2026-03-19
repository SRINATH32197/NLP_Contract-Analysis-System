import uuid
from typing import List

from fastapi import APIRouter, File, Form, HTTPException, UploadFile, BackgroundTasks
from starlette import status

from app.models.domain import (
    ContractUploadResponse,
    ContractAnalysisResult,
    ContractStatus,
    SearchQuery,
    SearchResponse,
)

router = APIRouter()

# ─── Contract Processing ────────────────────────────────────────────────

@router.post(
    "/upload",
    response_model=ContractUploadResponse,
    status_code=status.HTTP_202_ACCEPTED,
    description="Upload a contract (PDF, DOCX, IMG) for analysis.",
)
async def upload_contract(
    file: UploadFile = File(...),
    background_tasks: BackgroundTasks = None
):
    try:
        # 1. Validate file type
        allowed_types = ["application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "image/jpeg", "image/png"]
        if file.content_type not in allowed_types:
            raise HTTPException(status_code=400, detail="Unsupported file format.")

        # 2. Generate a unique ID and save file (mock version for now)
        contract_id = str(uuid.uuid4())
        
        # In a real impl: File is saved to storage and celery task is spawned
        # e.g., celery_app.send_task("process_contract", args=[contract_id, file.filename])
        
        return ContractUploadResponse(
            id=contract_id,
            filename=file.filename,
            status=ContractStatus.PROCESSING,
            message="Contract uploaded and processing started."
        )

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get(
    "/{contract_id}/results",
    response_model=ContractAnalysisResult,
    description="Retrieve the analysis results (entities, clauses, risk) for a contract.",
)
async def get_contract_results(contract_id: str):
    # Mock retrieval logic
    # In a real impl: Fetch from database using the contract_id
    if not contract_id:
         raise HTTPException(status_code=404, detail="Contract not found")
    
    from datetime import datetime
    return ContractAnalysisResult(
        id=contract_id,
        filename="sample_contract.pdf",
        upload_date=datetime.utcnow(),
        status=ContractStatus.READY,
        entities=[],
        clauses=[]
    )

# ─── Search & Comparison ────────────────────────────────────────────────

@router.post(
    "/search",
    response_model=SearchResponse,
    description="Semantically search across processed contracts.",
)
async def semantic_search(query: SearchQuery):
    # Mock search logic
    return SearchResponse(results=[], query_time_ms=10.5)

@router.post(
    "/compare",
    description="Compare two contracts to find newly added risk clauses.",
)
async def compare_contracts(contract_id_a: str, contract_id_b: str):
    return {"message": f"Comparison between {contract_id_a} and {contract_id_b} pending."}
