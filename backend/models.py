# models.py
from db import database
from sqlalchemy import Column, Integer, String, Float, ForeignKey, DECIMAL, Date, func, DateTime, Boolean, Enum
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import relationship
import enum

class UserType(enum.Enum):
    CUSTOMER = 'CUSTOMER'
    SELLER = 'SELLER'
    ADMIN = 'ADMIN'

class PaymentType(enum.Enum):
    CARD = 'card'

class User(database.Model):
    __tablename__ = 'user'
    
    user_id = Column(Integer, primary_key=True, autoincrement=True)
    user_type = Column(Enum(UserType, values_callable=lambda x: [e.value for e in x]), nullable=False)
    first_name = Column(String(30), nullable=False)
    last_name = Column(String(30), nullable=False)
    email = Column(String(100), nullable=False)
    phone_number = Column(String(20), nullable=False)
    address = Column(String(255), nullable=False)
    password = Column(String(255), nullable=False)
    
    # define relationships
    # user (seller) sells product -> 1:N
    products = relationship("Product", back_populates="seller", cascade="all, delete-orphan")
    # user (customer) places order -> 1:N
    orders = relationship("CustomerOrder", back_populates="customer", cascade="all, delete-orphan")
    # use (customer) creates cart -> 1:1
    cart = relationship("Cart", back_populates="customer", uselist=False, cascade="all, delete-orphan")

    def to_dict(self):
        return {
            "id": self.user_id,
            "user_type": self.user_type.value,
            "first_name": self.first_name,
            "last_name": self.last_name,
            "email": self.email,
            "password": self.password,
            "address": self.address,
            "phone_number": self.phone_number,
        }

class Product(database.Model):
    __tablename__ = 'product'
    
    product_id = Column(Integer, primary_key=True, autoincrement=True)
    product_name = Column(String(100), nullable=False)
    price = Column(DECIMAL(10, 2), nullable=False)
    stock = Column(Integer, nullable=False, default=0)
    image_url = Column(String(255))
    seller_id = Column(Integer, ForeignKey('user.user_id'), nullable=False) # indicates total participation
    
    # relationships
    # user (seller) sells product -> 1:N
    seller = relationship("User", back_populates="products")
    # product appears in cart items -> 1:N
    cart_items = relationship("CartItem", back_populates="product", cascade="all, delete-orphan")
    # product is part of order items -> 1:N
    order_items = relationship("OrderItem", back_populates="product", cascade="all, delete-orphan")

class Cart(database.Model):
    __tablename__ = 'cart'
    
    cart_id = Column(Integer, primary_key=True, autoincrement=True)
    customer_id = Column(Integer, ForeignKey('user.user_id'), nullable=False)
    
    # relationships
    # user (customer) creates cart -> 1:1
    customer = relationship("User", back_populates="cart")
    #cart contains cart item(s) -> 1:N
    cart_items = relationship("CartItem", back_populates="cart")

class CartItem(database.Model):
    __tablename__ = 'cart_item'
    
    cart_id = Column(Integer, ForeignKey('cart.cart_id'), primary_key=True)
    product_id = Column(Integer, ForeignKey('product.product_id'), primary_key=True)
    price_per_item = Column(DECIMAL(6, 2), nullable=False)
    quantity = Column(Integer, nullable=False, default=1)
    
    # relationships
    # cart contains cart item(s) -> 1:N
    cart = relationship("Cart", back_populates="cart_items")
    # product appears in cart items -> 1:N
    product = relationship("Product", back_populates="cart_items")

class CustomerOrder(database.Model):
    __tablename__ = 'customer_order'
    
    order_no = Column(Integer, primary_key=True, autoincrement=True)
    order_date = Column(Date, default=func.current_date())
    total_amount = Column(DECIMAL(10, 2), nullable=False)
    status = Column(String(50), default='ordered')
    customer_id = Column(Integer, ForeignKey('user.user_id'), nullable=False)
    
    # relationships
    # user (customer) places order -> 1:N
    customer = relationship("User", back_populates="orders")
    # order requires order item(s) 1:N
    order_items = relationship("OrderItem", back_populates="order", cascade="all, delete-orphan")
    # order is contingent on payment 1:1
    payment = relationship("Payment", back_populates="order", uselist=False, cascade="all, delete-orphan")

class OrderItem(database.Model):
    __tablename__ = 'order_item'
    
    order_no = Column(Integer, ForeignKey('customer_order.order_no'), primary_key=True)
    product_id = Column(Integer, ForeignKey('product.product_id'), primary_key=True)
    item_price = Column(DECIMAL(10, 2), nullable=False)
    quantity = Column(Integer, nullable=False, default=1)
    
    # relationships
    # order requires order item(s) -> 1:N
    order = relationship("CustomerOrder", back_populates="order_items")
    # product is part of order items -> 1:N
    product = relationship("Product", back_populates="order_items")

class Payment(database.Model):
    __tablename__ = 'payment'
    
    payment_id = Column(Integer, primary_key=True, autoincrement=True)
    order_no = Column(Integer, ForeignKey('customer_order.order_no'))
    payment_date = Column(Date, default=func.current_date())
    payment_type = Column(Enum(PaymentType))
    
    # relationship
    # order is contingent on payment 1:1
    order = relationship("CustomerOrder", back_populates="payment")