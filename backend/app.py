from flask import Flask, render_template, request, redirect, url_for, jsonify
from flask_cors import CORS
from sqlalchemy import text
import os
from db import database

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
    

@app.route("/users", methods=["POST"])
def add_user():
    try:
        # data = request.get_json()
        # name = data.get("name")
        # email = data.get("email")
        # password = data.get("password")
        # phone_number = data.get("phone_number")
        # user_type = data.get("user_type")

    
        first_name = request.form.get("first_name")
        last_name = request.form.get("last_name")
        email = request.form.get("email")
        password = request.form.get("password")
        phone_number = request.form.get("phone_number")
        user_type = request.form.get("user_type")

        if not first_name or not last_name or not email or not password:
            return {"error": "Missing name or email"}, 400

        query = text("""
            INSERT INTO user (first_name, last_name, email, password, phone_number, user_type)
            VALUES (:first_name, :last_name, :email, :password, :phone_number, :user_type)
                     """)     


        database.session.execute(query, {
            "first_name": first_name,
            "last_name": last_name,
            "email": email,
            "password": password,
            "phone_number": phone_number,
            "user_type": user_type
        }
        )
        database.session.commit()

        return {"message": "User added successfully!"}, 201
    except Exception as e:
        return {"error": str(e)}, 500


# web page to insert data into user table
@app.route("/add-user", methods=["GET"])
def add_user_page():
    return render_template("add_user.html")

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