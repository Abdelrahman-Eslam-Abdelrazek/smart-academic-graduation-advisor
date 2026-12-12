"""Provider-neutral model adapter (design decision D13).

The routes never call a vendor SDK directly; they call `get_provider()`. To add the real cloud model,
write a new class with the same methods and return it from get_provider() when AI_PROVIDER says so.
Before sending text to a cloud model, remove names, college codes, phone numbers and grades (FR-BOT-34).
"""

import hashlib
import re
from typing import Protocol

import numpy as np

from app.core.config import get_settings

EMBEDDING_DIM = 256


class ModelProvider(Protocol):
    def embed(self, texts: list[str]) -> list[list[float]]: ...
    def generate(self, prompt: str) -> str: ...


class MockProvider:
    """Deterministic, offline stand-in. Same text -> same vector, similar words -> closer vectors."""

    def embed(self, texts: list[str]) -> list[list[float]]:
        return [self._embed_one(t) for t in texts]

    def generate(self, prompt: str) -> str:
        return "[mock answer] " + prompt[:200]

    @staticmethod
    def _embed_one(text: str) -> list[float]:
        vec = np.zeros(EMBEDDING_DIM)
        for token in re.findall(r"\w+", text.lower()):
            h = int(hashlib.md5(token.encode()).hexdigest(), 16)
            vec[h % EMBEDDING_DIM] += 1.0
        norm = np.linalg.norm(vec)
        return (vec / norm if norm else vec).tolist()


def get_provider() -> ModelProvider:
    settings = get_settings()
    if settings.ai_provider == "mock":
        return MockProvider()
    raise NotImplementedError(f"Provider '{settings.ai_provider}' is not implemented yet")


def cosine(a: list[float], b: list[float]) -> float:
    va, vb = np.asarray(a), np.asarray(b)
    denom = np.linalg.norm(va) * np.linalg.norm(vb)
    return float(va @ vb / denom) if denom else 0.0
