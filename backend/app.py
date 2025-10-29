from flask import Flask, render_template, request, redirect, url_for, jsonify
from flask_cors import CORS
from sqlalchemy import text
import os
from db import database
from models import User, UserAddress

app = Flask(__name__)
CORS(app, origins=["http://localhost:3001"])

DB_USER = os.getenv("DB_USER", "myuser")
DB_PASS = os.getenv("DB_PASS", "mypassword")
DB_HOST = os.getenv("DB_HOST", "db")
DB_NAME = os.getenv("DB_NAME", "stickaroo")

DATABASE_URL = f"mysql+pymysql://{DB_USER}:{DB_PASS}@{DB_HOST}:3306/{DB_NAME}"
app.config['SQLALCHEMY_DATABASE_URI'] = DATABASE_URL
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

database.init_app(app)

# remove or change later
@app.route("/api/db-test")
def db_test():
    try:
        with database.engine.connect() as conn:
            result = conn.execute(text("SELECT 1")).fetchone()
        return jsonify(success=True, result=result[0])
    except Exception as e:
        return jsonify(success=False, error=str(e)), 500

@app.route("/users")
def users():
    try:
        result = database.session.execute(
            text("SELECT * FROM `user`")
        ).mappings().all()
        return {"users": [dict(r) for r in result]}
    except Exception as e:
        return {"error": str(e)}, 500


@app.route("/hello")
def hello_world():
    return "<p>Hello, World!</p>"


@app.route("/success/<name>")
def success(name):
    return "welcome %s!" %name 


@app.route("/", methods=['POST', 'GET'])
def index():
    if request.method == 'POST':
        user = request.form['name']
        return redirect(url_for('success', name=user))
    return render_template('index.html')
        

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)