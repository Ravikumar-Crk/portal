import sqlite3
import os

DB_PATH = os.path.join(os.path.dirname(__file__), 'database.db')

def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    # Enable foreign key support
    conn.execute("PRAGMA foreign_keys = ON;")
    return conn

def query_db(query, args=(), one=False):
    """Executes a SELECT query and returns results as lists of dictionaries."""
    conn = get_db_connection()
    cur = conn.cursor()
    try:
        cur.execute(query, args)
        rv = cur.fetchall()
        return (dict(rv[0]) if rv else None) if one else [dict(row) for row in rv]
    finally:
        conn.close()

def execute_db(query, args=(), commit=True):
    """Executes an INSERT, UPDATE, or DELETE query and returns the last inserted row ID."""
    conn = get_db_connection()
    cur = conn.cursor()
    try:
        cur.execute(query, args)
        if commit:
            conn.commit()
        return cur.lastrowid
    finally:
        conn.close()
