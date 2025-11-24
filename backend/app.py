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

# remove or change later
@app.route("/api/db-test")
def db_test():
    try:
        with database.engine.connect() as conn:
            result = conn.execute(text("SELECT 1")).fetchone()
        return jsonify(success=True, result=result[0])
    except Exception as e:
        return jsonify(success=False, error=str(e)), 500

# get/view users from user table
@app.route("/users")
def users():
    try:
        # get all users from table
        all_users = User.query.all()

        # list that will store user objects and will be returned to display
        user_list = []

        # iterate over every row in user table
        for user in all_users:
            # create a dictionary with user info for each row
            user_dict = {
                "user_id": user.user_id,
                "user_type": user.user_type,
                "first_name": user.first_name,
                "last_name": user.last_name,
                "email": user.email,
                "password": user.password,
                "phone_number": user.phone_number,
            }

            # append each user object into list
            user_list.append(user_dict)
        
        return {"users": user_list}
    
    except Exception as e:
        print("ERROR IN /users:", e)
        return {"error": str(e)}, 500

# adds new users when registered in signup
@app.route("/users", methods=["POST"])
def add_user():
    try:

        # request json contents from the frontend
        data = request.get_json()
        user_type = data.get("user_type")
        first_name = data.get("first_name")
        last_name = data.get("last_name")
        first_name = data.get("first_name")
        last_name = data.get("last_name")
        email = data.get("email")
        password = data.get("password")
        phone_number = data.get("phone_number")

        # unable to proceed if missing required fields
        if not first_name or not last_name or not email or not password:
            return {"error": "Missing name, email, password!"}, 400

        # create a new instance/row
        new_user = User(
            user_type=user_type,
            first_name=first_name,
            last_name=last_name,
            email=email,
            password=password,
            phone_number=phone_number
        )

        # add user into user table in database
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

# update user info
@app.route("/update_user", methods=["PUT"])
def update_user():
    data = request.get_json()
    user_id = data.get("user_id")

    # find user
    user = User.query.get(user_id)
    if not user:
        return {"error": "User not found"}, 404
    
    #update fields provided
    user.first_name = data.get("first_name", user.first_name)
    user.last_name = data.get("last_name", user.last_name)
    user.email = data.get("email", user.email)
    user.password = data.get("password", user.password)
    user.phone_number = data.get("phone", user.phone_number)

    try:
        database.session.commit()
        return {"message": "User updated successfully", "user": user.to_dict()}
    except Exception as e:
        database.session.rollback()
        return {"error": str(e)}, 500



# endpoint verifies logins
@app.route("/login", methods=["POST"])
def login():
    try:

        # request json contents(email and password) from frontend
        data = request.get_json()
        email = data.get("email")
        password = data.get("password")

        # cannot proceed if any of the fields are missing
        if not email or not password:
            return {"error": "Missing email or password"}, 400
        
        # check if specified user email exists in database
        user = User.query.filter_by(email=email).first()

        # if user does not exist, then cannot proceed
        if not user:
            return {"error": "User does not exist"}, 404
        
        # if it is the wrong password, then cannot proceed
        if user.password != password:
            return {"error": "Incorrect password"}, 401
        
        # successful log in
        # keep track of user instance throughout the webapp once logged in
        user_data = {
            "id": user.user_id,
            "user_type": user.user_type,
            "first_name": user.first_name,
            "last_name": user.last_name,
            "email": user.email,
            "password": user.password,
            "phone_number": user.phone_number,

        }

        return {"message": "Login successful", "user": user_data}, 200
    
    except Exception as e:
        print("ERROR in /login", e)
        return {"error": str(e)}, 500



@app.route("/products", methods=["GET"])
def get_products():
    try: 
        # equivalent to JOIN in raw SQL
        products = Product.query.options(joinedload(Product.seller)).all()
        products_list = []

        for product in products:
            products_dict = {
                "id": product.product_id,
                "name": product.product_name,
                "price": float(product.price),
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
        product_id = data.get("productId")

        print(f"Parsed data - name: {name}, price: {price}, stock: {stock}, seller_id: {seller_id}")  # DELETE LATER

        if not name or price is None or stock is None or not seller_id or not product_id:
            print("Missing required fields")
            return {"error": "Missing required fields!"}, 400
        
        # verify seller
        seller = User.query.filter_by(user_id=seller_id).first()
        if not seller:
            print(f"Seller not found with ID: {seller_id}")
            return {"error": "Seller not found!"}, 404

        if seller.user_type != 'seller':
            print(f"User is not a seller. User type: {seller.user_type}")
            return {"error": "User is not a seller!"}, 400

        new_product = Product(
            product_id=product_id,
            product_name=name,
            price=price,
            stock=stock, 
            image_url=image_url,
            seller_id=seller_id
        )

        database.session.add(new_product)
        database.session.commit()

        print("Product committed to database") # DELTE LATER

        database.session.refresh(new_product)

        product_data = {
            "id": new_product.product_id,
            "name": new_product.product_name,
            "price": float(new_product.price),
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
        seller_id = data.get("sellerId")

        product = Product.query.filter_by(product_id=prod_id, seller_id=seller_id).first() 
        
        if not product:
            return jsonify({"error": "Product not found or you don't have permission to edit it!"}), 404

        product.product_name = name
        product.price = price
        product.stock = stock

        database.session.commit()

        product_data = {
            "id": product.product_id,
            "name": product.product_name,
            "price": float(product.price),
            "stock": product.stock,
            "image_url": product.image_url,
            "seller_id": product.seller_id,
            "seller_name": f"{product.seller.first_name} {product.seller.last_name}",
        }

        return jsonify(product_data)
    
    except Exception as e:
        print("ERROR IN /products PUT:", e)
        database.session.rollback()
        return {"error": str(e)}, 500   

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)