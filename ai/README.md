# AI Service (Python FastAPI)

Owner: **Abdelrahman Islam**. Internal service — only the ASP.NET Core backend calls it, with the `X-API-Key` header.
The contract (endpoints + JSON shapes) is in [`app/schemas/contract.py`](app/schemas/contract.py) and in
section 3.6 of `docs/Design-Phase-Database-and-Architecture.docx`.

## Run it

```powershell
cd ai
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload --port 8000
```

Open http://localhost:8000/docs to try every endpoint. Run tests with `pytest`.

## Structure

```text
ai/
├── app/
│   ├── main.py              # creates the FastAPI app
│   ├── api/routes.py        # the endpoints: /health /embed /similarity /recommend /chat/understand /chat/answer /search /course-content/draft
│   ├── schemas/contract.py  # request/response models = the contract with the backend
│   ├── services/provider.py # provider-neutral model adapter (MockProvider now, cloud model later)
│   └── core/                # settings (.env) and API-key check
├── tests/                   # pytest
├── requirements.txt
└── .env.example
```

## Rules

- `AI_PROVIDER=mock` gives deterministic fake results, so the backend can integrate without a key or internet.
- Every response returns `model_version`; the backend stores it with each vector.
- Answers come only from the `tool_results` the backend sends — never from the model's own knowledge.
- Remove names, college codes, phone numbers and grades before sending text to a cloud model.
- Changing a request/response shape = tell the backend team first.
