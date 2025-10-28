import mariadb
import os

def get_connection():
    return mariadb.connect(
        host=os.getenv("DB_HOST", "db"),
        user=os.getenv("DB_USER", "myuser"),
        password=os.getenv("DB_PASSWORD", "mypassword"),
        database=os.getenv("DB_NAME", "mydb"),
        port=int(os.getenv("DB_PORT", 3306))
    )