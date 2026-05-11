from fastapi import APIRouter, HTTPException
from database import get_connection

router = APIRouter()

@router.post("/workers/{worker_id}/rate")
def thumbs_up(worker_id: int):
    conn = get_connection()
    worker = conn.execute("SELECT * FROM workers WHERE id = ?", (worker_id,)).fetchone()
    if not worker:
        conn.close()
        raise HTTPException(status_code=404, detail="Worker not found")
    conn.execute("UPDATE workers SET thumbs_up = thumbs_up + 1 WHERE id = ?", (worker_id,))
    conn.commit()
    updated = conn.execute("SELECT thumbs_up FROM workers WHERE id = ?", (worker_id,)).fetchone()
    conn.close()
    return {"thumbs_up": updated["thumbs_up"]}
