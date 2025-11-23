import traceback
from flask import Flask, render_template, request, redirect, url_for, jsonify
from flask_cors import CORS
from sqlalchemy import text
from sqlalchemy.orm import joinedload
from sqlalchemy.orm import joinedload
import os
from db import database
from models import User, Product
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
        database.session.rollback()
        return {"error": str(e)}, 500
    
# web page to insert data into user table
@app.route("/add-user", methods=["GET"])
def add_user_page():
    return render_template("add_user.html")


@app.route("/products", methods=["GET"])
def get_products():
    try: 
        # equivalent to JOIN in raw SQL
        products = Product.query.options(joinedload(Product.seller)).all()
        products_list = []

        for product in products:
            products_dict = {
                "id": product.id,
                "name": product.name,
                "price": product.price,
                "stock": product.stock,
                "image_url": product.image_url,
                "seller_id": product.seller_id,
                "seller_name": f"{product.seller.first_name} {product.seller.last_name}",
            }

            products_list.append(products_dict)

        return jsonify({"products": products_list})
    
    except Exception as e:
        print("ERROR IN /products")
        return {"error": str(e)}, 500
    
@app.route("/products/seller/<int:seller_id>", methods=["GET"])
def get_seller_products(seller_id):
    try:
        products = Product.query.options(joinedload(Product.seller)).filter(
            Product.seller_id == seller_id
        ).all()

        products_list = []

        for product in products:
            products_dict = {
                "id": product.id,
                "name": product.name,
                "price": product.price,
                "stock": product.stock,
                "image_url": product.image_url,
                "seller_id": product.seller_id,
                "seller_name": f"{product.seller.first_name} {product.seller.last_name}",
            }

            products_list.append(products_dict)

        return jsonify({"products": products_list})
    
    except Exception as e:
        print("ERROR IN /products")
        return {"error": str(e)}, 500

@app.route("/products", methods=["POST"])
def create_product():
    try:
        data = request.json
        print("Received product data:", data) # DELETE LATER

        name = data.get("name")
        price = data.get("price")
        stock = data.get("stock")
        image_url = data.get("imageUrl")
        seller_id = data.get("sellerId") 

        print(f"Parsed data - name: {name}, price: {price}, stock: {stock}, seller_id: {seller_id}")  # DELETE LATER

        if not name or price is None or stock is None or not seller_id:
            print("Missing required fields")
            return {"error": "Missing required fields!"}, 400
        
        # verify seller
        seller = User.query.filter_by(id=seller_id).first()
        if not seller:
            print(f"Seller not found with ID: {seller_id}")
            return {"error": "Seller not found!"}, 404

        if seller.user_type != 'seller':
            print(f"User is not a seller. User type: {seller.user_type}")
            return {"error": "User is not a seller!"}, 400

        new_product = Product(
            name = name,
            price = price,
            stock = stock, 
            image_url = image_url,
            seller_id = seller_id
        )

        database.session.add(new_product)
        database.session.commit()

        print("Product committed to database") # DELTE LATER

        database.session.refresh(new_product)

        product_data = {
            "id": new_product.id,
            "name": new_product.name,
            "price": new_product.price,
            "stock": new_product.stock,
            "image_url": new_product.image_url,
            "seller_id": new_product.seller_id,
            "seller_name": f"{seller.first_name} {seller.last_name}",
        }

        # convert the added product object into a JSON with a successful HTTP status code
        return jsonify(product_data), 201 
    
    except Exception as e:
        print("ERROR IN /products POST:", e)
        database.session.rollback()
        return {"error": str(e)}, 500

@app.route("/products/<int:prod_id>", methods=["PUT"])
def update_product(prod_id):
    try:
        data = request.json
        name = data.get("name")
        price = data.get("price")
        stock = data.get("stock")
        seller_id = data.get("sellerId") # TODO: double check

        product = Product.query.filter_by(id=prod_id, seller_id=seller_id).first()
        
        if not product:
            return jsonify({"error": "Product not found or you don't have permission to edit it!"}), 404

        product.name = name
        product.price = price
        product.stock = stock

        database.session.commit()

        product_data = {
            "id": product.id,
            "name": product.name,
            "price": product.price,
            "stock": product.stock,
            "image_url": product.image_url,
            "seller_id": product.seller_id,
            "seller_name": f"{product.seller.first_name} {product.seller.last_name}",
            "created_at": product.created_at.isoformat() if product.created_at else None,
            "updated_at": product.updated_at.isoformat() if product.updated_at else None
        }

        return jsonify(product_data)
    
    except Exception as e:
        print("ERROR IN /products PUT:", e)
        database.session.rollback()
        return {"error": str(e)}, 500   

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)