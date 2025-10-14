from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
import os

# URL DE CONEXIÓN A LA BASE DE DATOS
DATABASE_URL = os.getenv("DATABASE_URL", "mysql+pymysql://root:@localhost/pet_services")

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

# ✅ ESTA FUNCIÓN ES CLAVE
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
