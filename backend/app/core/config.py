from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    PROJECT_NAME: str = "Pet Services Platform"
    DATABASE_URL: str = "mysql+pymysql://root:@localhost/pet_services"
    SECRET_KEY: str = "secret-key-example"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30

settings = Settings()
