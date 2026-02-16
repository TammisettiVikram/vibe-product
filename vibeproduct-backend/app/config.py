from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    APP_NAME: str = "Vibe Dashboard API"
    VERSION: str = "1.0.0"

settings = Settings()
