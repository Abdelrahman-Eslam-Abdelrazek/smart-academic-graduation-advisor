from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """All configuration comes from environment variables / .env (see .env.example)."""

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    ai_api_key: str = "local-dev-key"
    ai_provider: str = "mock"
    ai_provider_api_key: str = ""
    ai_model_version: str = "mock-v1"
    similarity_threshold: float = 0.80


@lru_cache
def get_settings() -> Settings:
    return Settings()
