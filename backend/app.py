import traceback, time, uuid
from flask import Flask, render_template, request, redirect, url_for, jsonify, request, send_from_directory
from flask_cors import CORS
from sqlalchemy import text
from sqlalchemy.orm import joinedload
from werkzeug.utils import secure_filename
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

UPLOAD_FOLDER = "uploads/"
ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg"}

app.config['SQLALCHEMY_DATABASE_URI'] = DATABASE_URL
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024

database.init_app(app)

if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

def allowed_file(filename):
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS

@app.route("/test-upload", methods=["POST"])
def test_upload():
    try:
        print("=== TEST UPLOAD ENDPOINT HIT ===")
        print("Request method:", request.method)
        print("Content-Type:", request.headers.get('Content-Type'))
        print("Content-Length:", request.headers.get('Content-Length'))
        
        print("Form data received:")
        for key in request.form:
            print(f"  {key}: {request.form[key]}")
        
        print("Files received:")
        for key in request.files:
            file = request.files[key]
            print(f"  {key}: {file.filename} (size: {len(file.read())} bytes)")
            file.seek(0)  # Reset file pointer for future reads
        
        return jsonify({
            "success": True,
            "message": "Test upload successful",
            "form_fields": list(request.form.keys()),
            "file_fields": list(request.files.keys()),
            "received_data": {
                "name": request.form.get("name"),
                "price": request.form.get("price"), 
                "stock": request.form.get("stock"),
                "sellerId": request.form.get("sellerId"),
                "has_image": 'image' in request.files
            }
        })
        
    except Exception as e:
        print("Error in test upload:", str(e))
        import traceback
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500

@app.route("/uploads/<filename>")
def uploaded_file(filename):
    return send_from_directory(app.config["UPLOAD_FOLDER"], filename)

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
        all_users = User.query.all()
        user_list = []

        for user in all_users:
            user_dict = {
                "user_id": user.user_id,
                "user_type": user.user_type,
                "first_name": user.first_name,
                "last_name": user.last_name,
                "email": user.email,
                "password": user.password,
                "phone_number": user.phone_number,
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
                "id": product.product_id,
                "name": product.product_name,
                "price": float(product.price),
                "stock": product.stock,
                "image_url": f"/uploads/{product.image_url}",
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
                "id": product.product_id,
                "name": product.product_name,
                "price": float(product.price),
                "stock": product.stock,
                "image_url": f"/uploads/{product.image_url}",  # Add /uploads/ prefix
                "seller_id": product.seller_id,
                "seller_name": f"{product.seller.first_name} {product.seller.last_name}",
            }

            products_list.append(products_dict)

        return jsonify({"products": products_list})
    
    except Exception as e:
        print("ERROR IN /products/seller")
        return {"error": str(e)}, 500

@app.route("/products", methods=["POST"])
def create_product():
    try:
        name = request.form.get("name")
        price = request.form.get("price")
        stock = request.form.get("stock")
        seller_id = request.form.get("sellerId")
        file = request.files.get("image")

        # validate inputs
        missing_fields = []
        if not name: missing_fields.append("name")
        if not price: missing_fields.append("price")
        if not stock: missing_fields.append("stock")
        if not seller_id: missing_fields.append("sellerId")
        if not file: missing_fields.append("image")

        if missing_fields:
            return {"error": f"Missing fields: {', '.join(missing_fields)}"}, 400
        
        if file.filename == '':
            return {"error": "No file selected"}, 400

        if not allowed_file(file.filename):
            return {"error": "Invalid image file"}, 400

        # save image
        filename = secure_filename(file.filename)
        unique_filename = f"{int(time.time())}_{uuid.uuid4().hex[:8]}_{filename}"
        file_path = os.path.join(app.config["UPLOAD_FOLDER"], unique_filename)
        file.save(file_path)
        print(f"File saved to: {file_path}")

        # convert price/stock to proper types
        price = float(price)
        stock = int(stock)
        seller_id = int(seller_id)

        # verify seller exists
        seller = User.query.filter_by(user_id=seller_id).first()
        if not seller:
            return {"error": "Seller not found"}, 404
        
        if seller.user_type != "seller":
            return {"error": "User is not a seller"}, 400

        # create product
        new_product = Product(
            product_name=name,
            price=price,
            stock=stock,
            image_url=unique_filename,
            seller_id=seller_id
        )

        database.session.add(new_product)
        database.session.commit()
        database.session.refresh(new_product)

        image_url = f"/uploads/{unique_filename}"

        return {
            "id": new_product.product_id,
            "name": new_product.product_name,
            "price": float(new_product.price),
            "stock": new_product.stock,
            "image_url": image_url,
            "seller_id": new_product.seller_id,
            "seller_name": f"{seller.first_name} {seller.last_name}"
        }, 201
    
    except Exception as e:
        print("ERROR IN /products POST:", str(e))
        print("Traceback:")
        traceback.print_exc()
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

# temporary replace this with something else
@app.route("/", methods=['POST', 'GET'])
def index():
    if request.method == 'POST':
        user = request.form['name']
        return redirect(url_for('success', name=user))
    return render_template('index.html')


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)