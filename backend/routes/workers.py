from fastapi import APIRouter, HTTPException
from database import get_connection
from models import WorkerRegister, AvailabilityToggle
import asyncio

router = APIRouter()

# This will be injected by main.py after the manager is created
broadcast = None

SKILL_LABELS = {
    "cleaning":  "ಮನೆಕೆಲಸ",
    "gardening": "ತೋಟಗಾರಿಕೆ",
    "cooking":   "ಅಡುಗೆ",
    "security":  "ಕಾವಲು",
    "plumbing":  "ಪ್ಲಂಬಿಂಗ್",
    "other":     "ಇತರೆ",
}

def row_to_dict(row):
    d = dict(row)
    d["skill_label"] = SKILL_LABELS.get(d.get("skill", "other"), d.get("skill", ""))
    d["is_available"] = bool(d.get("is_available", 0))
    return d

# ─── List all workers (available first, then by area) ──────────────────────────
@router.get("/workers")
def list_workers():
    conn = get_connection()
    rows = conn.execute(
        "SELECT * FROM workers ORDER BY is_available DESC, area ASC, thumbs_up DESC"
    ).fetchall()
    conn.close()
    return [row_to_dict(r) for r in rows]

# ─── Register a new worker ──────────────────────────────────────────────────────
@router.post("/workers/register")
def register_worker(data: WorkerRegister):
    if len(data.pin) != 4 or not data.pin.isdigit():
        raise HTTPException(status_code=400, detail="PIN must be exactly 4 digits")
    if data.skill not in SKILL_LABELS:
        raise HTTPException(status_code=400, detail=f"Invalid skill. Choose from: {list(SKILL_LABELS.keys())}")
    conn = get_connection()
    try:
        conn.execute(
            "INSERT INTO workers (name, phone, skill, area, daily_rate, pin) VALUES (?, ?, ?, ?, ?, ?)",
            (data.name, data.phone, data.skill, data.area, data.daily_rate, data.pin)
        )
        conn.commit()
    except Exception as e:
        conn.close()
        raise HTTPException(status_code=409, detail="ಈ ಫೋನ್ ನಂಬರ್ ಈಗಾಗಲೇ ನೋಂದಣಿ ಆಗಿದೆ.")
    worker = conn.execute("SELECT * FROM workers WHERE phone = ?", (data.phone,)).fetchone()
    conn.close()
    return {"message": "ನೋಂದಣಿ ಯಶಸ್ವಿಯಾಗಿದೆ!", "worker": row_to_dict(worker)}

# ─── Toggle availability (PIN protected) ───────────────────────────────────────
@router.patch("/workers/{worker_id}/availability")
async def toggle_availability(worker_id: int, data: AvailabilityToggle):
    conn = get_connection()
    worker = conn.execute("SELECT * FROM workers WHERE id = ?", (worker_id,)).fetchone()
    if not worker:
        conn.close()
        raise HTTPException(status_code=404, detail="Worker not found")
    if worker["pin"] != data.pin:
        conn.close()
        raise HTTPException(status_code=403, detail="ತಪ್ಪು PIN. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.")
    conn.execute(
        "UPDATE workers SET is_available = ? WHERE id = ?",
        (1 if data.is_available else 0, worker_id)
    )
    conn.commit()
    updated = conn.execute("SELECT * FROM workers WHERE id = ?", (worker_id,)).fetchone()
    conn.close()
    worker_dict = row_to_dict(updated)
    # Broadcast real-time update to all connected browser clients
    if broadcast:
        await broadcast({"type": "availability_update", "worker": worker_dict})
    return {"message": "ಸ್ಥಿತಿ ನವೀಕರಿಸಲಾಗಿದೆ!", "worker": worker_dict}

# ─── Get single worker by phone (for worker dashboard login) ───────────────────
@router.post("/workers/login")
def worker_login(data: dict):
    phone = data.get("phone", "")
    pin   = data.get("pin", "")
    conn  = get_connection()
    worker = conn.execute("SELECT * FROM workers WHERE phone = ?", (phone,)).fetchone()
    if not worker or worker["pin"] != pin:
        conn.close()
        raise HTTPException(status_code=403, detail="ತಪ್ಪು ಫೋನ್ ಅಥವಾ PIN.")
    conn.close()
    return row_to_dict(worker)
