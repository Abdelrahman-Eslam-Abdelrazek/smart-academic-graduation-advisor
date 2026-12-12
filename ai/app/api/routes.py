"""HTTP endpoints of the AI service. All of them (except /health) need the X-API-Key header.

The current logic is a working MOCK so the backend can integrate from day one.
Replace each TODO with the real implementation; keep the request/response shapes the same.
"""

import re

from fastapi import APIRouter, Depends

from app.core.config import Settings, get_settings
from app.core.security import require_api_key
from app.schemas import contract as c
from app.services.provider import cosine, get_provider

router = APIRouter()
secured = APIRouter(dependencies=[Depends(require_api_key)])


@router.get("/health")
def health(settings: Settings = Depends(get_settings)) -> dict:
    return {"status": "ok", "model_version": settings.ai_model_version}


@secured.post("/embed", response_model=c.EmbedResponse)
def embed(req: c.EmbedRequest, settings: Settings = Depends(get_settings)):
    vectors = get_provider().embed([i.text for i in req.items])
    return c.EmbedResponse(
        model_version=settings.ai_model_version,
        results=[c.EmbedResult(id=i.id, vector=v) for i, v in zip(req.items, vectors)],
    )


@secured.post("/similarity", response_model=c.SimilarityResponse)
def similarity(req: c.SimilarityRequest, settings: Settings = Depends(get_settings)):
    query = get_provider().embed([req.text])[0]
    scored = sorted(
        (c.SimilarityMatch(id=x.id, title=x.title, score=round(cosine(query, x.vector), 4)) for x in req.candidates),
        key=lambda m: m.score,
        reverse=True,
    )[: req.top_k]
    top = scored[0].score if scored else 0.0
    return c.SimilarityResponse(
        model_version=settings.ai_model_version,
        threshold=settings.similarity_threshold,
        blocked=top >= settings.similarity_threshold,
        matches=scored,
    )


@secured.post("/recommend", response_model=c.RecommendResponse)
def recommend(req: c.RecommendRequest, settings: Settings = Depends(get_settings)):
    # TODO(AI): semantic ranking with embeddings + passed courses. Mock = specialization overlap.
    wanted = {s.lower() for s in req.specializations}
    ranked = sorted(
        (
            c.RankedIdea(id=i.id, score=len(wanted & {s.lower() for s in i.specializations}) / max(len(wanted), 1))
            for i in req.ideas
        ),
        key=lambda r: r.score,
        reverse=True,
    )[: req.top_n]
    return c.RecommendResponse(model_version=settings.ai_model_version, results=ranked)


@secured.post("/chat/understand", response_model=c.UnderstandResponse)
def chat_understand(req: c.UnderstandRequest, settings: Settings = Depends(get_settings)):
    # TODO(AI): intent + entity extraction with the model. Mock = course-code regex.


    code = re.search(r"\b([A-Z]{2,4})\s?(\d{3})\b", req.message.upper())
    if code:
        return c.UnderstandResponse(
            model_version=settings.ai_model_version,
            intent="get_course",
            entities={"course_code": f"{code.group(1)} {code.group(2)}"},
            confidence=0.9,
        )
    return c.UnderstandResponse(model_version=settings.ai_model_version, intent="unknown", entities={}, confidence=0.2)


@secured.post("/chat/answer", response_model=c.AnswerResponse)
def chat_answer(req: c.AnswerRequest, settings: Settings = Depends(get_settings)):
    # Grounded only: the answer is built from tool results, never from the model's own knowledge (FR-BOT-09).
    if not req.tool_results:
        return c.AnswerResponse(
            model_version=settings.ai_model_version,
            answer="This information is not available in the approved sources.",
            source_ids=[],
        )
    context = "\n".join(t.content for t in req.tool_results)
    return c.AnswerResponse(
        model_version=settings.ai_model_version,
        answer=get_provider().generate(f"Question: {req.question}\nFacts:\n{context}"),
        source_ids=[t.source_id for t in req.tool_results],
    )


@secured.post("/search", response_model=c.SearchResponse)
def search(req: c.SearchRequest, settings: Settings = Depends(get_settings)):
    query = get_provider().embed([req.query])[0]
    hits = sorted(
        (c.SearchHit(id=ch.id, score=round(cosine(query, ch.vector), 4)) for ch in req.chunks),
        key=lambda h: h.score,
        reverse=True,
    )[: req.top_k]
    return c.SearchResponse(model_version=settings.ai_model_version, hits=hits)


@secured.post("/course-content/draft", response_model=c.DraftResponse)
def course_content_draft(req: c.DraftRequest, settings: Settings = Depends(get_settings)):
    # TODO(AI): draft description/topics/keywords from the syllabus only (FR-KNW-10). Admin approves it.
    words = [w for w in req.syllabus_text.split() if len(w) > 5]
    return c.DraftResponse(
        model_version=settings.ai_model_version,
        description=req.syllabus_text[:300],
        topics=list(dict.fromkeys(words))[:5],
        keywords=list(dict.fromkeys(w.lower() for w in words))[:10],
    )
