from fastapi import FastAPI

from app.api.routes import router, secured

app = FastAPI(
    title="Smart Academic Advisor — AI Service",
    version="0.1.0",
    description="Internal service. Only the ASP.NET Core backend calls it (X-API-Key).",
)

app.include_router(router)
app.include_router(secured)
