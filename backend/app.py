import traceback
from flask import Flask, render_template, request, redirect, url_for, jsonify
from flask_cors import CORS
from sqlalchemy import text
from sqlalchemy.orm import joinedload
import os
from db import database
from models import User, Product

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

# temporary hardcoded database
products = [
    {"id": 1, "name": "Capybara", "price": 4.5, "stock": 5, "imageUrl": "/stickers/capybara_stk.png"},
    {"id": 2, "name": "Shiba", "price": 2, "stock": 10, "imageUrl": "/stickers/shiba_stk.png"},
    {"id": 3, "name": "Octocat", "price": 2.35, "stock": 2, "imageUrl": "/stickers/octocat_stk.png"},
]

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
        user_list = []

        for user in users:
            user_dict = {
                "user_id": user.id,
                "user_type": user.user_type,
                "first_name": user.first_name,
                "last_name": user.last_name,
                "email": user.email,
                "password": user.password,
                "phone_number": user.phone_number,
                # TODO: INCLUDE ADDRESS 
                "created_at": user.created_at.isoformat() if user.created_at else None
            }

            user_list.append(user_dict)
        
        return {"users": user_list}
    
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

        if not first_name or not last_name or not email or not password:
            return {"error": "Missing name, email, password!"}, 400

        new_user = User(
            user_type=user_type,
            first_name=first_name,
            last_name=last_name,
            email=email,
            password=password,
            phone_number=phone_number
        )

        database.session.add(new_user)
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

@app.route("/products", methods=["GET"])
def get_products():
    try: 
        prods = []

        result = database.session.execute(
            text("SELECT p.*, u.user_id FROM product p JOIN user u ON p.seller_id = u.user_id")
        ).mappings().all()

        for r in result:
            prod_dict = dict(r)
            prods.append(prod_dict)

        return jsonify({"products": prods})
    
    except Exception as e:
        print("ERROR IN /product")
        return {"error": str(e)}, 500

# @app.route("/products", methods=["POST"])
# def create_product():
#     try:
#         data = request.json
#         name = data.get("name")
#         price = data.get("price")
#         stock = data.get("stock")
#         image_url = data.get("imageUrl")
#         seller_id = data.get("seller_id")

#         if not name or price is None or stock is None:
#             return {"error": "Missing required fields!"}, 400
        
#         verify_seller = database.session.execute(
#             text ("SELECT id, user_type FROM user WHERE id = :seller_id"),
            
#         )
        
#         query = text("""
#             INSERT INTO `product` (name, price, stock, image_url)
#          """)

#         # create a new id for the product
#         if products:
#             all_ids = []
#             for p in products:
#                 prod_id = p["id"]

#                 all_ids.append(prod_id)

#             max_id = max(all_ids)
#             new_prod_id = max_id + 1

#         else:
#             # if not previous products in the database, start with ID 1000
#             new_prod_id = 1000 

#         new_prod = {
#             "id": new_prod_id,
#             "name": data["name"],
#             "price": data["price"],
#             "stock": data["stock"],
#             "imageUrl": data["imageUrl"]
#         }

#         products.append(new_prod)

#         # convert the added product object into a JSON with a successful HTTP status code
#         return jsonify(new_prod), 201 

@app.route("/products/<int:prod_id>", methods=["PUT"])
def update_product(prod_id):
    data = request.json

    for p in products:
        if p["id"] == prod_id:
            p.update(data)
            return jsonify(p)
        
    return jsonify({"error":"Product not found!"}), 404        

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)