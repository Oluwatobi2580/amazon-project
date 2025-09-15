import sqlite3

conn = sqlite3.connect('users.db')
c = conn.cursor()
c.execute('''
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL
)
''')
# Add a test user
c.execute('INSERT OR IGNORE INTO users (username, password) VALUES (?, ?)', ('admin', 'secret123'))
conn.commit()
conn.close()