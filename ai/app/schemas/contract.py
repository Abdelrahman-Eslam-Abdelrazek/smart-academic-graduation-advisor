"""Request/response models = the AI JSON contract with the backend (design doc section 3.6).

Change a model here ONLY after agreeing with the backend team, then update their AI client.
Every response carries `model_version` so the backend can store it next to each vector.
"""

from pydantic import BaseModel, Field


class VersionedResponse(BaseModel):
    model_version: str


# ---- /embed ---------------------------------------------------------------
class EmbedItem(BaseModel):
    id: str
    text: str


class EmbedRequest(BaseModel):
    items: list[EmbedItem]


class EmbedResult(BaseModel):
    id: str
    vector: list[float]


class EmbedResponse(VersionedResponse):
    results: list[EmbedResult]


# ---- /similarity ----------------------------------------------------------
class Candidate(BaseModel):
    id: str
    title: str
    vector: list[float]


class SimilarityRequest(BaseModel):
    text: str
    candidates: list[Candidate]
    top_k: int = Field(default=5, ge=1, le=50)


class SimilarityMatch(BaseModel):
    id: str
    title: str
    score: float


class SimilarityResponse(VersionedResponse):
    threshold: float
    blocked: bool
    matches: list[SimilarityMatch]


# ---- /recommend -----------------------------------------------------------
class Idea(BaseModel):
    id: str
    title: str
    description: str
    specializations: list[str]


class RecommendRequest(BaseModel):
    specializations: list[str]
    passed_courses: list[str] = []
    ideas: list[Idea]
    top_n: int = Field(default=10, ge=1, le=50)


class RankedIdea(BaseModel):
    id: str
    score: float


class RecommendResponse(VersionedResponse):
    results: list[RankedIdea]


# ---- /chat/understand -----------------------------------------------------
class UnderstandRequest(BaseModel):
    message: str
    history: list[str] = []


class UnderstandResponse(VersionedResponse):
    intent: str
    entities: dict[str, str]
    confidence: float


# ---- /chat/answer ---------------------------------------------------------
class ToolResult(BaseModel):
    tool: str
    source_id: str
    content: str


class AnswerRequest(BaseModel):
    question: str
    tool_results: list[ToolResult]


class AnswerResponse(VersionedResponse):
    answer: str
    source_ids: list[str]


# ---- /search --------------------------------------------------------------
class SearchChunk(BaseModel):
    id: str
    text: str
    vector: list[float]


class SearchRequest(BaseModel):
    query: str
    chunks: list[SearchChunk]
    top_k: int = Field(default=5, ge=1, le=50)


class SearchHit(BaseModel):
    id: str
    score: float


class SearchResponse(VersionedResponse):
    hits: list[SearchHit]


# ---- /course-content/draft -------------------------------------------------
class DraftRequest(BaseModel):
    course_code: str
    syllabus_text: str


class DraftResponse(VersionedResponse):
    description: str
    topics: list[str]
    keywords: list[str]
