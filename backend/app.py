from flask import Flask, render_template, request, redirect, url_for, jsonify
from flask_cors import CORS
from sqlalchemy import create_engine
import os
from db import get_connection

app = Flask(__name__)
CORS(app, origins=["http://localhost:3001"])

DB_USER = os.getenv("DB_USER", "root")
DB_PASS = os.getenv("DB_PASS", "password123")
DB_HOST = os.getenv("DB_HOST", "db")
DB_NAME = os.getenv("DB_NAME", "mydb")

DATABASE_URL = f"mysql+pymysql://{DB_USER}:{DB_PASS}@{DB_HOST}:3306/{DB_NAME}"
engine = create_engine(DATABASE_URL)

# @app.route('/')
# def index():
#     return render_template('index.html')

@app.route("/api/db-test")
def db_test():
    try:
        conn = get_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT 1")
        result = cursor.fetchone()
        cursor.close()
        conn.close()
        return jsonify(success=True, result=result)
    except Exception as e:
        return jsonify(success=False, error=str(e)), 500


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