import sqlite3
import os

DB_PATH = os.path.join(os.path.dirname(__file__), "mane_kelsa.db")

def get_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS workers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            phone TEXT NOT NULL UNIQUE,
            skill TEXT NOT NULL,
            area TEXT NOT NULL,
            daily_rate INTEGER NOT NULL,
            pin TEXT NOT NULL,
            is_available INTEGER DEFAULT 0,
            thumbs_up INTEGER DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    conn.commit()
    conn.close()
    print("[OK] Database initialized.")
