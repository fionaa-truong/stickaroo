import mariadb
import os
from flask_sqlalchemy import SQLAlchemy

database = SQLAlchemy() # connection to SQLAlchemy

# connect to db 
def get_connection():
    return mariadb.connect(
        host=os.getenv("DB_HOST", "db"),
        user=os.getenv("DB_USER", "myuser"),
        password=os.getenv("DB_PASSWORD", "mypassword"),
        database=os.getenv("DB_NAME", "mydb"),
        port=int(os.getenv("DB_PORT", 3306))
    )

# initialize the db
def init_database(app):
    database.init_app(app)
    with app.app_context():
        database.create_all()