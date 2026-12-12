from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)
HEADERS = {"X-API-Key": "local-dev-key"}


def test_health_is_public():
    res = client.get("/health")
    assert res.status_code == 200
    assert res.json()["status"] == "ok"


def test_secured_endpoint_needs_key():
    assert client.post("/embed", json={"items": []}).status_code == 401


def test_similarity_blocks_identical_idea():
    vec = client.post("/embed", headers=HEADERS, json={"items": [{"id": "p1", "text": "Smart parking system using IoT"}]}).json()
    body = {
        "text": "Smart parking system using IoT",
        "candidates": [{"id": "p1", "title": "Smart Parking", "vector": vec["results"][0]["vector"]}],
    }
    res = client.post("/similarity", headers=HEADERS, json=body).json()
    assert res["blocked"] is True
    assert res["matches"][0]["score"] >= 0.99


def test_answer_without_sources_refuses():
    res = client.post("/chat/answer", headers=HEADERS, json={"question": "What is CS 101?", "tool_results": []}).json()
    assert res["source_ids"] == []
    assert "not available" in res["answer"]
