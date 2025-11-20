import traceback
from flask import Flask, render_template, request, redirect, url_for, jsonify
from flask_cors import CORS
from sqlalchemy import text
import os
from db import database

app = Flask(__name__)
CORS(app, origins=["http://localhost:3000"])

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
        print("ERROR IN /users:", e)
        return {"error": str(e)}, 500
    

@app.route("/users", methods=["POST"])
def add_user():
    try:
        data = request.get_json()
        user_type = data.get("user_type")
        first_name = data.get("first_name")
        last_name = data.get("last_name")
        email = data.get("email")
        password = data.get("password")
        phone_number = data.get("phone_number")
        


        # if not first_name or not last_name or not email or not password:
        if not first_name or not last_name or not email or not password:
            return {"error": "Missing name or email or password"}, 400

        query = text("""
            INSERT INTO `user` (user_type, first_name, last_name, email, password, phone_number)
            VALUES (:user_type, :first_name, :last_name, :email, :password, :phone_number)
                     """)     


        database.session.execute(query, {
            "user_type": user_type,
            "first_name": first_name,
            "last_name": last_name,
            "email": email,
            "password": password,
            "phone_number": phone_number,

        }
        )

        database.session.commit()

        return {"message": "User added successfully!"}, 201
    except Exception as e:
        print("ERROR IN /users")
        print("Exception:", e)
        print("Traceback:")
        traceback.print_exc()
        return {"error": str(e)}, 500


# web page to insert data into user table
@app.route("/add-user", methods=["GET"])
def add_user_page():
    return render_template("add_user.html")

@app.route("/signin", methods=["POST"])
def signin(): 
    try: 
        data = request.get_json()
        email = data.get("email")
        password = data.get("password")

        if not email or not password:
            return {"error": "Missing emailr or password"}, 400
        
        query = text(""" 
                    SELECT * 
                    FROM `user`
                    WHERE email = :email AND password = :password
                    """)
        
        database.session.execute(query, {
            "email": email,
            "password": password
        }
        )
        
    except Exception as e:
        return {"error": str(e)}, 500


@app.route("/products")
def products():
    try:
        result = database.session.execute(text("SELECT * FROM `product`")).mappings().all()
        return {"products": [dict(r) for r in result]}
    except Exception as e:
            return {"error": str(e)}, 500

@app.route("/products", methods=["POST"])
def add_product(): 
    try: 

        product_id = request.form.get("product_id")
        product_name = request.form.get("product_name")
        price = request.form.get("price")
        stock = request.form.get("stock")
        image_url = request.form.get("image_url")
        seller_id = request.form.get("seller_id")
        
        if not product_name or not price or not image_url:
             return {"error": "Missing required fields: name, price and/or image URL"}, 400
        
        query = text("""
            INSERT INTO product (product_id, product_name, price, stock, image_url, seller_id)
            VALUES (:product_id, :product_name, :price, :stock, :image_url, :seller_id)
                     """)   
        
        database.session.execute(query, {
            "product_id": product_id,
            "product_name": product_name,
            "price": price,
            "stock": stock,
            "image_url": image_url,
            "seller_id": seller_id
        }
        )
        database.session.commit()
        return {"message": "Product added successfully!"}, 201
    except Exception as e:
            return {"error": str(e)}, 500

@app.route("/add-product", methods=["GET"])
def add_product_page():
    return render_template("add_product.html")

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