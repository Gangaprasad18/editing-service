from sqlalchemy import Column, Integer, String

try:
    from .database import Base
except ImportError:
    from database import Base


class Client(Base):
    __tablename__ = "clients"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String(100), nullable=False)
    email = Column(String(100), nullable=False)

    phone = Column(String(20), nullable=True)
    instagram = Column(String(100), nullable=True)

    service = Column(String(100), nullable=True)
    goal = Column(String(300), nullable=True)