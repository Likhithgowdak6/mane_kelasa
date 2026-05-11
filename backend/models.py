from pydantic import BaseModel
from typing import Optional

class WorkerRegister(BaseModel):
    name: str
    phone: str
    skill: str          # e.g. "cleaning", "gardening", "cooking", "security"
    area: str
    daily_rate: int
    pin: str            # 4-digit PIN chosen by worker

class AvailabilityToggle(BaseModel):
    pin: str
    is_available: bool

class RateWorker(BaseModel):
    pass  # No auth needed for thumbs up
