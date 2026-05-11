import os
import json
import socket
import logging
import asyncio
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from database import init_db
from routes.workers import router as workers_router
from routes.ratings import router as ratings_router

logger = logging.getLogger("uvicorn")

def get_local_ip():
    """Get the machine's LAN IP address reliably."""
    try:
        # Connect to a public IP (doesn't actually send data) to find local IP
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        try:
            return socket.gethostbyname(socket.gethostname())
        except Exception:
            return "localhost"

# ─── WebSocket Connection Manager ─────────────────────────────────────────────
class ConnectionManager:
    def __init__(self):
        self.active_connections: list[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)

    async def broadcast(self, message: dict):
        data = json.dumps(message, ensure_ascii=False)
        dead = []
        for connection in self.active_connections:
            try:
                await connection.send_text(data)
            except Exception:
                dead.append(connection)
        for d in dead:
            self.active_connections.remove(d)

manager = ConnectionManager()

# ─── App Lifespan ──────────────────────────────────────────────────────────────
@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    local_ip = get_local_ip()
    # Write directly to stderr — always visible even with uvicorn's reload
    import sys
    sep = "=" * 52
    sys.stderr.write(f"\n{sep}\n")
    sys.stderr.write(f"  Mane-Kelsa is READY!\n")
    sys.stderr.write(f"{sep}\n")
    sys.stderr.write(f"  [PC]    http://localhost:8000\n")
    sys.stderr.write(f"  [PHONE] http://{local_ip}:8000\n")
    sys.stderr.write(f"  (Phone must be on the same WiFi)\n")
    sys.stderr.write(f"{sep}\n\n")
    sys.stderr.flush()
    yield


app = FastAPI(title="Mane-Kelsa API", lifespan=lifespan)

# ─── CORS (allow all origins for local dev) ───────────────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── Inject WebSocket broadcast into routes ───────────────────────────────────
# Monkey-patch the workers router so availability changes broadcast
from routes import workers as workers_module
workers_module.broadcast = manager.broadcast  # type: ignore

# ─── Include Routers ──────────────────────────────────────────────────────────
app.include_router(workers_router, prefix="/api")
app.include_router(ratings_router, prefix="/api")

# ─── WebSocket endpoint ───────────────────────────────────────────────────────
@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            await websocket.receive_text()   # keep alive
    except WebSocketDisconnect:
        manager.disconnect(websocket)

# ─── Serve frontend static files ──────────────────────────────────────────────
FRONTEND_DIR = os.path.join(os.path.dirname(__file__), "..", "frontend")
if os.path.exists(FRONTEND_DIR):
    app.mount("/", StaticFiles(directory=FRONTEND_DIR, html=True), name="frontend")

# ─── Run ──────────────────────────────────────────────────────────────────────
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
