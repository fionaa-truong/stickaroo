import traceback, time, uuid
from flask import Flask, render_template, request, redirect, url_for, jsonify, request, send_from_directory
from flask_cors import CORS
from sqlalchemy import text
from sqlalchemy.orm import joinedload
from werkzeug.utils import secure_filename
import os
from db import database
from models import User, Product, UserType, Cart, CartItem, CustomerOrder, OrderItem, Payment, PaymentType

app = Flask(__name__) # create an instance of the flask app
CORS(app, origins=["http://localhost:3000"]) # page to access the UI

# retrieve database information
DB_USER = os.getenv("DB_USER", "myuser")
DB_PASS = os.getenv("DB_PASS", "mypassword")
DB_HOST = os.getenv("DB_HOST", "db")
DB_NAME = os.getenv("DB_NAME", "stickaroo")

# retrieve the database based on the user, password, host, and database name
DATABASE_URL = f"mysql+pymysql://{DB_USER}:{DB_PASS}@{DB_HOST}:3306/{DB_NAME}"

# handles image uploads
UPLOAD_FOLDER = "uploads/"
ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg"}

# configure flask 
app.config['SQLALCHEMY_DATABASE_URI'] = DATABASE_URL
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024

# initialize the database
database.init_app(app)

# create a folder to store uploaded images if it does not already exist
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

# allowed file name formats
def allowed_file(filename):
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS

# backend home page
@app.route("/", methods=['POST', 'GET'])
def index():
    return render_template('index.html')

# view uploaded files
@app.route("/uploads/<filename>")
def uploaded_file(filename):
    return send_from_directory(app.config["UPLOAD_FOLDER"], filename) # retrieve the file to display

'''General backend routes'''

# adds new users when registered in signup
@app.route("/api/users", methods=["POST"])
def add_user():
    try:
        # request json contents from the frontend
        data = request.get_json()
        user_type_str = data.get("user_type")
        first_name = data.get("first_name")
        last_name = data.get("last_name")
        email = data.get("email")
        password = data.get("password")
        phone_number = data.get("phone_number")
        address = data.get("address")

        # unable to proceed if missing required fields
        if not user_type_str or not first_name or not last_name or not email or not password or not address:
            return {"error": "Missing name, email, password, or address!"}, 400
        
        mapping = {
            "customer": UserType.CUSTOMER,
            "seller": UserType.SELLER,
            "admin": UserType.ADMIN
        }

        user_type = mapping.get(user_type_str)
        if not user_type:
            return {"error": "Invalid user_type"}, 400

        # create a new instance/row
        new_user = User(
            user_type=user_type,
            first_name=first_name,
            last_name=last_name,
            email=email,
            password=password,
            phone_number=phone_number,
            address=address
        )

        # add user into user table in database
        database.session.add(new_user)
        database.session.commit()

        # create a new cart for the user(if they are a customer)
        if user_type == UserType.CUSTOMER:
            new_cart = Cart(customer_id=new_user.user_id)
            database.session.add(new_cart)
            database.session.commit()

        return {"message": "User added successfully!",
                "user": {
                    "user_id": new_user.user_id,
                    "first_name": new_user.first_name,
                    "last_name": new_user.last_name,
                    "email": new_user.email,
                    "user_type": new_user.user_type.value,
                    "phone_number": new_user.phone_number,
                    "address": new_user.address
                }}, 201
    
    except Exception as e:
        print("ERROR IN /api/users")
        print("Exception:", e)
        print("Traceback:")
        traceback.print_exc()
        database.session.rollback()
        return {"error": str(e)}, 500

# update user info
@app.route("/api/update_user", methods=["PUT"])
def update_user():
    data = request.get_json()
    user_id = data.get("user_id")

    # find user
    user = User.query.get(user_id)
    if not user:
        return {"error": "User not found"}, 404
    
    # Update only provided fields
    if "first_name" in data:
        user.first_name = data["first_name"]

    if "last_name" in data:
        user.last_name = data["last_name"]

    if "email" in data:
        if User.query.filter(User.email == data["email"], User.user_id != user_id).first():
            return {"error": "Email already in use"}, 400
        user.email = data["email"]

    if "password" in data:
        user.password = data["password"]

    if "phone_number" in data:
        user.phone_number = data["phone_number"]

    if "address" in data:
        user.address = data["address"]

    try:
        database.session.commit()
        return {"message": "User updated successfully"}
    
    except Exception as e:
        database.session.rollback()
        print("ERROR IN /api/update_user:", e)
        return {"error": str(e)}, 500

# endpoint verifies logins
@app.route("/api/login", methods=["POST"])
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
            "user_id": user.user_id,
            "user_type": user.user_type.value,
            "first_name": user.first_name,
            "last_name": user.last_name,
            "email": user.email,
            "password": user.password,
            "phone_number": user.phone_number,
            "address": user.address

        }

        return {"message": "Login successful", "user": user_data}, 200
    
    except Exception as e:
        database.session.rollback()
        print("ERROR in /api/login", e)
        return {"error": str(e)}, 500

''' Admin backend routes '''

# get/view users from user table
@app.route("/api/users")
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
                "user_type": user.user_type.value,
                "first_name": user.first_name,
                "last_name": user.last_name,
                "email": user.email,
                "password": user.password,
                "phone_number": user.phone_number,
                "address":user.address,
            }

            # append each user object into list
            user_list.append(user_dict)
        
        return {"users": user_list}
    
    except Exception as e:
        database.session.rollback()
        print("ERROR IN /api/users:", e)
        return {"error": str(e)}, 500

# retrieve all products in the database
@app.route("/api/products", methods=["GET"])
def get_products():
    try: 
        # equivalent to joining product and seller tables in raw SQL
        # only display products with stock, indicating that it was not deleted
        products = Product.query.options(joinedload(Product.seller)).filter(Product.stock >= 0).all()
        products_list = [] # initialize empty list to store product information

        # iterate through each file in the database and store it in local variables
        for product in products:
            # create a dictionary with user info for each row
            products_dict = {
                "id": product.product_id,
                "name": product.product_name,
                "price": float(product.price),
                "stock": product.stock,
                "image_url": f"/uploads/{product.image_url}",
                "seller_id": product.seller_id,
                "seller_name": f"{product.seller.first_name} {product.seller.last_name}",
            }

            # append each product object into list
            products_list.append(products_dict)

        # return data as a JSON
        return jsonify({"products": products_list})
    
    except Exception as e:
        database.session.rollback()
        print("ERROR IN /api/products")
        return {"error": str(e)}, 500
    
# get/view carts from cart table (admin)
@app.route("/api/carts")
def get_cart():
    try:
        # get all carts from table AND join it with user to get the customer's name
        all_carts = Cart.query.options(joinedload(Cart.customer),joinedload(Cart.cart_items)).all()

        # list that will store cart objects and will be returned to display
        cart_list = []

        # iterate over every row in cart table
        for cart in all_carts:
            # create a dictionary with cart info for each row
            total_items = sum(item.quantity for item in cart.cart_items)
            cart_list.append({
                "cart_ID": cart.cart_id,
                "customer_id": cart.customer_id,
                "customer_name": f"{cart.customer.first_name} {cart.customer.last_name}",
                "total_items": total_items,
            })
        
        return {"carts": cart_list}
    
    except Exception as e:
        database.session.rollback()
        print("ERROR IN /api/carts:", e)
        return {"error": str(e)}, 500
    
# see all cart-items taht exist in database (admin)
@app.route("/api/cart-items/<int:cart_id>")
def get_cart_items(cart_id):
    try:
        # join CartItem, Product, User
        all_cart_items = CartItem.query.filter_by(cart_id=cart_id).options(joinedload(CartItem.product).joinedload(Product.seller)).all()

        cart_items = []

        # create cart item objects that contain data that needs to be displayed
        for cart_item in all_cart_items:
            cart_items.append({
                "product_id": cart_item.product_id,
                "quantity": cart_item.quantity,
                "seller_id": cart_item.product.seller_id,
                "seller": f"{cart_item.product.seller.first_name} {cart_item.product.seller.last_name}",

            })
        return {"cart_items": cart_items}
    except Exception as e:
        database.session.rollback()
        print("ERROR IN /api/cart-items:", e)
        return {"error": str(e)}, 500

# get/view orders from CustomerOrder table(admin)
@app.route("/api/orders")
def get_orders_admin():
    try:
        # join Order, User
        all_orders = CustomerOrder.query.options(joinedload(CustomerOrder.customer)).all()
        orders_list = []

        # create order objects that contain all data that needs to be displayed 
        for order in all_orders:
            orders_list.append({
                "order_num": order.order_no,
                "order_date": order.order_date.isoformat() if order.order_date else None,
                "total": order.total_amount,
                "status": order.status,
                "customer_id": order.customer_id,
                "customer_name": f"{order.customer.first_name} {order.customer.last_name}",
            })
        
        return {"orders": orders_list}
    except Exception as e:
        database.session.rollback()
        print("ERROR IN /api/orders", e)
        return {"error": str(e)}, 500
        
# retrieve all order numbers only, used for payment input
@app.route("/api/orders/simple", methods=["GET"])
def get_simple_orders():
    try:
        orders = CustomerOrder.query.all()
        return [{"order_no": o.order_no} for o in orders], 200
    except Exception as e:
        return {"error": str(e)}, 500
    
# view all order items that exist in database (admin)
@app.route("/api/order-items/<int:order_no>")
def get_order_items(order_no):
    try:
        # join OrderItem, Product, User
        all_order_items = OrderItem.query.filter_by(order_no=order_no).options(joinedload(OrderItem.product).joinedload(Product.seller)).all()
        order_items = []

        # get all data that needs to be displayed in table
        for order_item in all_order_items:
            order_items.append({
                "product_ID": order_item.product_id,
                "qty": order_item.quantity,
                "seller_id": order_item.product.seller_id,
                "seller": f"{order_item.product.seller.first_name} {order_item.product.seller.last_name}",

            })
        return {"order_items": order_items}
    
    except Exception as e:
        database.session.rollback()
        print("ERROR IN /api/order-items:", e)
        return {"error": str(e)}, 500 

''' Seller backend routes '''

# sellers can only view and edit products that they created/sell
@app.route("/api/products/seller/<int:seller_id>", methods=["GET"])
def get_seller_products(seller_id):
    try:
        # equivalent to joining product and seller tables in raw SQL
        products = Product.query.options(joinedload(Product.seller)).filter(
            Product.seller_id == seller_id,
            Product.stock >= 0 # only keep products with stock, as negative indicates that it was deleted
        ).all()

        products_list = [] # initialize empty list to store product details

        # iterate through all products and append their information to a dictionary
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

            # append each product and their information to a list
            products_list.append(products_dict)

        # return it as a JSON
        return jsonify({"products": products_list})
    
    except Exception as e:
        database.session.rollback()
        print("ERROR IN /api/products/seller")
        return {"error": str(e)}, 500

# enable sellers to create a new product and store it into the database
@app.route("/api/products", methods=["POST"])
def create_product():
    try:
        # retrieves values from frontend UI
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

        # displays errors for missing fields
        if missing_fields:
            return {"error": f"Missing fields: {', '.join(missing_fields)}"}, 400
        
        # displays errors for missing image file
        if file.filename == '':
            return {"error": "No image selected"}, 400

        # displays errors for invalid image format
        if not allowed_file(file.filename):
            return {"error": "Invalid image file"}, 400

        # save image
        filename = secure_filename(file.filename)
        unique_filename = f"{int(time.time())}_{uuid.uuid4().hex[:8]}_{filename}" # file is stored in the database with a unique ID to prevent duplicates
        file_path = os.path.join(app.config["UPLOAD_FOLDER"], unique_filename) # file path in local development starts in the upload folder
        file.save(file_path) # save the local file path
        print(f"File saved to: {file_path}")

        # convert price/stock to proper types
        price = float(price)
        stock = int(stock)
        seller_id = int(seller_id)

        # equivalent to WHERE in raw SQL, filtering for a specific user id
        seller = User.query.filter_by(user_id=seller_id).first()

         # verify seller exists
        if not seller:
            return {"error": "Seller not found"}, 404
        
        # verify that the user is a seller
        if seller.user_type != UserType.SELLER:
            return {"error": "User is not a seller"}, 400

        # create product and add it to the table using ORM instead of raw SQL queries
        new_product = Product(
            product_name=name,
            price=price,
            stock=stock,
            image_url=unique_filename,
            seller_id=seller_id
        )

        # add the new product and its correlating info to the database
        database.session.add(new_product)
        database.session.commit()
        database.session.refresh(new_product)

        # location of the uploaded image is in the "uploads" folder
        image_url = f"/uploads/{unique_filename}" 

        # return the new product's details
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
        print("ERROR IN /api/products POST:", str(e))
        print("Traceback:")
        traceback.print_exc()
        database.session.rollback()
        return {"error": str(e)}, 500

# allow sellers to update their product information
@app.route("/api/products/<int:prod_id>", methods=["PUT"])
def update_product(prod_id):
    try:
        data = request.json # extract json from HTTP request

        # retrieves respective information from JSON 
        name = data.get("name")
        price = data.get("price")
        stock = data.get("stock")
        seller_id = data.get("sellerId")

        # equivalent to WHERE in raw SQL, filtering for the respective product id from a specific seller
        product = Product.query.filter_by(product_id=prod_id, seller_id=seller_id).first() 
        
        # check if the product exists
        if not product:
            return jsonify({"error": "Product not found!"}), 404

        # assign variables based on retrieved data 
        product.product_name = name
        product.price = price
        product.stock = stock

        database.session.commit()

        # dictionary to store all product data
        product_data = {
            "id": product.product_id,
            "name": product.product_name,
            "price": float(product.price),
            "stock": product.stock,
            "image_url": f"/uploads/{product.image_url}", 
            "seller_id": product.seller_id,
            "seller_name": f"{product.seller.first_name} {product.seller.last_name}",
        }

        # return data as a JSON
        return jsonify(product_data)
    
    except Exception as e:
        print("ERROR IN /api/products PUT:", e)
        database.session.rollback()
        return {"error": str(e)}, 500   
    
# allow sellers to delete their existing products
@app.route("/api/products/<int:prod_id>", methods=["DELETE"])
def delete_product(prod_id):
    try:
        data = request.json # extract json from HTTP request
        seller_id = data.get("sellerId") # retrieve the seller id

        # equivalent to WHERE in raw SQL, filtering for the respective product id from a specific seller
        product = Product.query.filter_by(product_id=prod_id, seller_id=seller_id).first()
        
        # check if the product exists
        if not product:
            return jsonify({"error": "Product not found!"}), 404

        product.stock = -1 # update stock to -1 instead of deleting from the database
        database.session.commit()

        return jsonify({
            "message": "Product deleted successfully", 
            "product": {
                "id": product.product_id,
                "name": product.product_name,
                "price": float(product.price),
                "stock": product.stock,
                "image_url": f"/uploads/{product.image_url}", 
                "seller_id": product.seller_id,
            }
            }), 200
    
    except Exception as e:
        print("ERROR IN /api/products DELETE:", e)
        database.session.rollback()
        return {"error": str(e)}, 500
    
# retrieve a specific sellers orders
@app.route("/api/orders/seller/<int:seller_id>", methods=["GET"])
def get_seller_orders(seller_id):
    try:
        # does a query by selecting specific fields, joining tables, filtering certain conditions, and only displaying distinct rows
        orders = database.session.query(
            # equivalent to `SELECT order_num, total` in raw sql
            CustomerOrder.order_no.label('order_num'), 
            CustomerOrder.order_date,
            CustomerOrder.total_amount.label('total'), 
            CustomerOrder.status,
            CustomerOrder.customer_id,
            User.first_name,
            User.last_name
        ).join(
            OrderItem, CustomerOrder.order_no == OrderItem.order_no
        ).join(
            Product, OrderItem.product_id == Product.product_id
        ).join(
            User, CustomerOrder.customer_id == User.user_id
        ).filter(
            Product.seller_id == seller_id
        ).distinct().all()

        orders_list = [] # initialize list to store order

        # iterate through each order to retrieve its information
        for order in orders:
            customer_name = f"{order.first_name} {order.last_name}"
            orders_list.append({
                "order_num": order.order_num,
                "order_date": order.order_date.isoformat() if order.order_date else None,
                "total": float(order.total) if order.total else 0.0,
                "status": order.status,
                "customer_id": order.customer_id,
                "customer_name": customer_name
            })

        # return it as a JSON
        return jsonify({"orders": orders_list})

    except Exception as e:
        database.session.rollback()
        print(f"ERROR IN /api/orders/seller: {e}")
        return {"error": str(e)}, 500

# the order items of a certain order from a specified seller
@app.route("/api/orders/<int:order_num>/seller/<int:seller_id>/items", methods=["GET"])
def get_seller_order_items(order_num, seller_id):
    try:
        # does a query to select fields, join tables, and filter conditions
        order_items = database.session.query(
            # equivalent to `SELECT product_ID, qty` in raw sql
            OrderItem.product_id.label('product_ID'),
            OrderItem.quantity.label('qty'),
            Product.product_name
        ).join(
            Product, OrderItem.product_id == Product.product_id
        ).filter(
            OrderItem.order_no == order_num,
            Product.seller_id == seller_id
        ).all()

        # validates order items
        if not order_items:
            return jsonify({"error": "Order not found or you don't have permission to view it"}), 404

        items_list = [] # initialize list to store order items

        # iterate through each order item and add its respective information
        for item in order_items:
            items_list.append({
                "product_ID": item.product_ID,
                "qty": item.qty,
                "product_name": item.product_name
            })
            
        # return as a JSON
        return jsonify({
            "order_items": items_list, 
            "order_num": order_num
        })
    
    except Exception as e:
        database.session.rollback()
        print(f"ERROR IN /api/orders/seller/items: {e}")
        return {"error": str(e)}, 500
    
# update the order status of a specific order
@app.route("/api/orders/<int:order_num>/status", methods=["PUT"])
def update_order_status(order_num):
    try:
        data = request.get_json() # retrieve data as a JSON
        new_status = data.get("status") # specifically extract the status

        # error if invalid status
        if new_status not in ["ordered", "shipped", "delivered"]:
            return {"error": "Invalid status"}, 400

        # retrieve the order number with the updated status
        order = CustomerOrder.query.filter_by(order_no=order_num).first()

        # error if invalid ordder
        if not order:
            return {"error": "Order not found"}, 404

        # update the order status with the new status
        order.status = new_status
        database.session.commit()

        return {"message": "Status updated successfully"}

    except Exception as e:
        database.session.rollback()
        print("ERROR IN /api/orders/status:", e)
        return {"error": str(e)}, 500

''' Customer backend routes '''

# get a specific customer's cart
@app.route("/api/cart/customer/<int:customer_id>", methods=["GET"])
def get_customer_cart(customer_id):
    try:
        # retrieve the cart from the database
        # equivalent to WHERE in raw SQL, filtering for a specific customer id
        cart = Cart.query.filter_by(customer_id=customer_id).first()
        
        # check if the cart exists
        if not cart:
            return {"items": []}

        # retrieve the cart items from the database
        # equivalent to WHERE in raw SQL, filtering for a specific cart id, and retrieves the coresponding product 
        #   and seller details via JOIN
        cart_items = CartItem.query.filter_by(cart_id=cart.cart_id).options(
            joinedload(CartItem.product).joinedload(Product.seller)
        ).all()
        
        items_list = [] # initialize an empty list to store the cart items

        # iterate through each item in the cart and appends its details to a dictionary
        for item in cart_items:
            items_list.append({
                "product_id": item.product.product_id,
                "product_name": item.product.product_name,
                "seller_name": f"{item.product.seller.first_name} {item.product.seller.last_name}",
                "price": float(item.product.price),
                "quantity": item.quantity,
                "image": f"/uploads/{item.product.image_url}",
                "stock": item.product.stock
            })
        
        return {"items": items_list}

    except Exception as e:
        database.session.rollback()
        print("ERROR IN /api/cart/customer:", e)
        return {"error": str(e)}, 500

# allows customers to add items to their cart    
@app.route("/api/cart/customer/<int:customer_id>", methods=["POST"])
def add_to_cart(customer_id):
    try:
        data = request.get_json() 
        product_id = data.get("product_id") # retrieve the product id
        quantity = data.get("quantity", 1) # retrieve the quantity of the item, with the fallback value of 1

        # ensure inputs are valid
        if not product_id:
            return {"error": "Product ID is required"}, 400

        # ensure product exists
        product = Product.query.get(product_id)
        if not product:
            return {"error": "Product not found"}, 404

        # ensure there is enough stock to meet the customer's order
        if product.stock < quantity:
            return {"error": "Insufficient stock"}, 400

        # retrive a specific customer's cart
        cart = Cart.query.filter_by(customer_id=customer_id).first()

        # create a new cart if one doesn't exist already
        if not cart:
            cart = Cart(customer_id=customer_id)
            database.session.add(cart)
            database.session.commit()
            database.session.refresh(cart)

        # checks if items exist in the cart already
        cart_item = CartItem.query.filter_by(
            cart_id=cart.cart_id, product_id=product_id
        ).first()

        # update an existing cart item
        if cart_item:
            # check if the quantity in the cart can be fulfilled based on available stock
            if cart_item.quantity + quantity > product.stock:
                return {"error": "Insufficient stock! Cannot exceed available stock."}, 400
            
            # update quantity if already in cart
            cart_item.quantity += quantity

        else: # add a new cart cart item
            cart_item = CartItem(
                cart_id=cart.cart_id,
                product_id=product_id,
                quantity=quantity
            )
            database.session.add(cart_item)

        database.session.commit()
        
        return {
            "message": "Item added to cart successfully",
            "cart_item": {
                "product_id": product_id,
                "product_name": product.product_name,
                "seller_name": f"{product.seller.first_name} {product.seller.last_name}",
                "price": float(product.price),
                "quantity": cart_item.quantity,
                "image": f"/uploads/{product.image_url}",
                "stock": product.stock
            }
        }, 200

    except Exception as e:
        database.session.rollback()
        print("ERROR IN /api/cart/customer POST:", e)
        return {"error": str(e)}, 500
    
# allows users to update the quantity of an item in their cart    
@app.route("/api/cart/customer/<int:customer_id>", methods=["PUT"])
def update_cart_item(customer_id):
    try:
        data = request.get_json()
        product_id = data.get("product_id") # retrieve the product id
        quantity = data.get("quantity") # retrieve the quantity

        # validates the product id and quantity
        if not product_id or quantity is None:
            return {"error": "Product ID and quantity are required"}, 400

        if quantity < 0:
            return {"error": "Quantity cannot be negative"}, 400

        # equivalent to WHERE in raw sql, filtering for a specific customer id
        cart = Cart.query.filter_by(customer_id=customer_id).first()

        # checks if the cart exists
        if not cart:
            return {"error": "Cart not found"}, 404

        # filters for a specific cart and product to update
        cart_item = CartItem.query.filter_by(
            cart_id=cart.cart_id, product_id=product_id
        ).first()

        # checks if the item exists in the cart
        if not cart_item:
            return {"error": "Item not found in cart"}, 404

        # checks the stock if the quantity is increased
        if quantity > cart_item.quantity:
            product = Product.query.get(product_id)
            if product.stock < quantity:
                return {"error": "Insufficient stock"}, 400

        # if quantity entered is less than or equal to 0, it is equivalent to removing the item from the cart
        if quantity <= 0:
            database.session.delete(cart_item)
            message = "Item removed from cart"
        else:
            cart_item.quantity = quantity
            message = "Cart updated successfully"

        database.session.commit()
        return {"message": message}, 200

    except Exception as e:
        database.session.rollback()
        print("ERROR IN /api/cart/customer PUT:", e)
        return {"error": str(e)}, 500

# allows customers to remove item from their cart
@app.route("/api/cart/customer/<int:customer_id>", methods=["DELETE"])
def remove_from_cart(customer_id):
    try:
        data = request.get_json()
        product_id = data.get("product_id") # retrieves the product id

        # verifies the product id
        if not product_id:
            return {"error": "Product ID is required"}, 400

        # equivalent to WHERE in raw SQL, filtering for a specific customer id
        cart = Cart.query.filter_by(customer_id=customer_id).first()

        # checks if the cart exists
        if not cart:
            return {"error": "Cart not found"}, 404

        # filters for a specific cart and product to delete
        cart_item = CartItem.query.filter_by(
            cart_id=cart.cart_id, product_id=product_id
        ).first()

        # checks if the item is in the cart
        if not cart_item:
            return {"error": "Item not found in cart"}, 404

        database.session.delete(cart_item) # removes the item from the cart
        database.session.commit()

        return {"message": "Item removed from cart successfully"}, 200
    except Exception as e:
        database.session.rollback()
        print("ERROR IN /api/cart/customer DELETE:", e)
        return {"error": str(e)}, 500

# retrieve orders from a specific customer
@app.route("/api/orders/customer/<int:customer_id>", methods=["GET"])
def get_customer_orders(customer_id):
    try:
        # does a query by selecting specific fields, joining tables, filtering certain conditions, and only displaying distinct rows
        orders = database.session.query(
            # equivalent to `SELECT order_num, total` in raw sql
            CustomerOrder.order_no.label('order_num'), 
            CustomerOrder.order_date,
            CustomerOrder.total_amount.label('total'), 
            CustomerOrder.status,
            CustomerOrder.customer_id,
            Product.seller_id,
            User.first_name,
            User.last_name
        ).join(
            OrderItem, CustomerOrder.order_no == OrderItem.order_no
        ).join(
            Product, OrderItem.product_id == Product.product_id
        ).join(
            User, Product.seller_id == User.user_id
        ).filter(
            # only take orders that are for the specifc customer
            CustomerOrder.customer_id == customer_id
        ).distinct().all()

        orders_list = [] # initialize list to store order

        # iterate through each order to retrieve its information
        for order in orders:
            seller_name = f"{order.first_name} {order.last_name}"
            orders_list.append({
                "order_num": order.order_num,
                "order_date": order.order_date.isoformat() if order.order_date else None,
                "total": float(order.total) if order.total else 0.0,
                "status": order.status,
                "seller_id": order.seller_id,
                "seller_name": seller_name
            })

        # return it as a JSON
        return jsonify({"orders": orders_list})

    except Exception as e:
        database.session.rollback()
        print(f"ERROR IN /api/orders/customer: {e}")
        return {"error": str(e)}, 500
    
# retrieve order items from a specific order
@app.route("/api/order_items/order/<int:order_num>", methods=["GET"])
def get_customer_order_items(order_num):
    try:
        order = CustomerOrder.query.get(order_num)

        if not order:
            return {"error": "Order not found"}, 404
        
        order_items = OrderItem.query.filter_by(order_no=order_num).all()
        order_items_list = [] # initialize list to store order

        # iterate through each order to retrieve its information
        for order_item in order_items:
            product = Product.query.get(order_item.product_id)

            if product:
                order_items_list.append({
                    "name": product.product_name,
                    "quantity": order_item.quantity,
                    "price": f"${product.price:.2f}",
                    "subtotal": f"${product.price * order_item.quantity:.2f}"
                })

        # return it as a JSON
        return jsonify({
            "order_no": order_num,
            "order_date": order.order_date.strftime("%Y-%m-%d"),
            "total_amount": f"${order.total_amount:.2f}",
            "status": order.status,
            "items": order_items_list 
        })

    except Exception as e:
        database.session.rollback()
        print(f"ERROR IN /api/order_items/orders: {e}")
        return {"error": str(e)}, 500
    
# allows customer's to checkout products in their cart    
@app.route("/api/checkout/<int:customer_id>", methods=["POST"])
def checkout(customer_id):
    try:
        data = request.get_json()
        items = data.get("items", []) # retrieve items, defaulting to an empty array

        # checks for items in the cart
        if not items:
            return {"error": "No items in cart"}, 400

        # retrieves the customer from the database
        customer = User.query.get(customer_id)

        # checks if the customer exists
        if not customer:
            return {"error": "Customer not found"}, 404

        total_amount = 0
        order_items = []
        
        # itereate through each item to retrieve its details
        for item in items:
            product_id = item.get("product_id")
            quantity = item.get("quantity")
            price = item.get("price")
            
            # retrieves the specific product
            product = Product.query.get(product_id)

            # checks if the product exists
            if not product:
                return {"error": f"Product {product_id} not found"}, 404
            
            # checks if the stocks is sufficient
            if product.stock < quantity:
                return {"error": f"Insufficient stock for {product.product_name}. Available: {product.stock}, Requested: {quantity}"}, 400
            
            total_amount += price * quantity

            order_items.append({
                "product": product,
                "quantity": quantity,
                "price": price
            })

        # create new order under the customer's id and set the status to ordered
        new_order = CustomerOrder(
            customer_id=customer_id,
            total_amount=total_amount,
            status="ordered"
        )

        # add the new order
        database.session.add(new_order)
        database.session.commit()
        database.session.refresh(new_order)

        # iterate through each order item to populate in the database
        for item_data in order_items:
            product = item_data["product"]
            quantity = item_data["quantity"]
            price = item_data["price"]
            
            # create order item
            order_item = OrderItem(
                order_no=new_order.order_no,
                product_id=product.product_id,
                quantity=quantity
            )

            database.session.add(order_item)
            
            # update product stock
            product.stock -= quantity

        # clear the customer's cart
        cart = Cart.query.filter_by(customer_id=customer_id).first()
        if cart:
            CartItem.query.filter_by(cart_id=cart.cart_id).delete()

        database.session.commit()

        return {
            "message": "Checkout successful",
            "order_no": new_order.order_no,
            "total_amount": float(total_amount),
            "status": new_order.status
        }, 200

    except Exception as e:
        database.session.rollback()
        print("ERROR IN /api/checkout:", e)
        return {"error": str(e)}, 500

# page to add payment
@app.route("/payments/add")
def payments_add_page():
    return render_template("payment_form.html")

# add payments to Payment table
@app.route("/api/payments", methods=["POST"])
def create_payment():
    try:
        data = request.get_json()

        # retrieve order number and payment type for validity checks
        order_no = data.get("order_no")
        payment_type = data.get("payment_type")

        # check if the order num and payment type were inputted properly
        if not order_no or not payment_type:
            return {"error": "order_no and payment_type not found"}, 400
        
        # check if order exists in the database
        order = CustomerOrder.query.filter_by(order_no=order_no).first()

        if not order:
            return {"error": "order does not exist"}, 404
        
        # each order can only have up to one payment
        if order.payment:
            return {"error": "This order already has a payment"}, 400
        
        # check if valid payment type
        payment_type = payment_type.upper()   # normalize user input to NAME format

        # validate that the name exists
        if payment_type not in PaymentType.__members__:
            return {"error": f"Invalid payment_type. Allowed: {[e.name for e in PaymentType]}"}, 400

        # get corresponding payment type from enum
        payment_enum = PaymentType[payment_type]

        # create new Payment object/row
        new_payment = Payment(
            order_no=order_no,
            payment_type=payment_enum
        )

        # insert into table
        database.session.add(new_payment)
        database.session.commit()

        return{
            "message": "Payment created successfully",
            "payment": {
                "payment_id": new_payment.payment_id,
                "order_no": new_payment.order_no,
                "payment_date": str(new_payment.payment_date),
                "payment_type": new_payment.payment_type.value,
            }
        }, 201
    
    except Exception as e:
        traceback.print_exc()
        database.session.rollback()
        return {"error": str(e)}, 500
    

# display all payments currently on the table
@app.route("/api/payments", methods=["GET"])
def get_all_payments():
    try:
        # get all rows from PAyment table
        payments = Payment.query.all()

        # list to be returned with all payment objects
        result = []

        # create object for each instance of payment and stick it in the list to be returned
        for p in payments:
            result.append({
                "payment_id": p.payment_id,
                "order_no": p.order_no,
                "payment_date": str(p.payment_date),
                "payment_type": p.payment_type.value
            })

        return result, 200
        
    except Exception as e:
        return {"error": str(e)}, 500


# load page on flask to check payment details for specific order
@app.route("/payments/check")
def payments_check_page():
    return render_template("payment_detail.html")

# view payment for specific order
@app.route("/api/payments/<int:order_no>", methods=["GET"])
def get_payment_by_order(order_no):
    try:
        # join Payment, Order, User, to grab payment details and customer name for better readibility
        payment = (database.session.query(Payment, User)
                   .join(CustomerOrder, Payment.order_no == CustomerOrder.order_no)
                   .join(User, User.user_id == CustomerOrder.customer_id)
                   .filter(Payment.order_no==order_no)
                   .first())

        # check if payment exists
        if not payment:
            return {"error": "Payment not found for this order"}, 400
        
        # unpacks tuple
        payment_data, user_data = payment
        
        # return object, which include details of payment for specific order
        return {
            "customer_name": f"{user_data.first_name} {user_data.last_name}",
            "payment_id": payment_data.payment_id,
            "order_no": payment_data.order_no,
            "payment_date": str(payment_data.payment_date),
            "payment_type": payment_data.payment_type.value,
        }, 200

    except Exception as e:
        return {"error": str(e)}, 500
    

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)