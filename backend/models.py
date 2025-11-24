# models.py
from db import database
from sqlalchemy import Column, Integer, String, Float, ForeignKey, DECIMAL
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import relationship

Base = declarative_base()

class User(database.Model):
    __tablename__ = 'user'
    
    user_id = Column(Integer, primary_key=True, autoincrement=True)
    user_type = Column(String(50))
    first_name = Column(String(30), nullable=False)
    last_name = Column(String(30), nullable=False)
    email = Column(String(100))
    password = Column(String(255))
    phone_number = Column(String(20))
    
    products = relationship("Product", back_populates="seller")

    def to_dict(self):
        return {
            "id": self.user_id,
            "user_type": self.user_type,
            "first_name": self.first_name,
            "last_name": self.last_name,
            "email": self.email,
            "password": self.password,
            "phone_number": self.phone_number,
        }

class Product(database.Model):
    __tablename__ = 'product'
    
    product_id = Column(String(50), primary_key=True, autoincrement=True)
    product_name = Column(String(100), nullable=False)
    price = Column(DECIMAL(10, 2), nullable=False)
    stock = Column(Integer, nullable=False, default=0)
    image_url = Column(String(255))
    seller_id = Column(Integer, ForeignKey('user.user_id'), nullable=False)
    
    seller = relationship("User", back_populates="products")# models.py
from db import database
from sqlalchemy import Column, Integer, String, Float, ForeignKey, DECIMAL
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import relationship

Base = declarative_base()

class User(database.Model):
    __tablename__ = 'user'
    
    user_id = Column(Integer, primary_key=True, autoincrement=True)
    user_type = Column(String(50))
    first_name = Column(String(30), nullable=False)
    last_name = Column(String(30), nullable=False)
    email = Column(String(100))
    password = Column(String(255))
    phone_number = Column(String(20))
    
    products = relationship("Product", back_populates="seller")

class Product(database.Model):
    __tablename__ = 'product'
    
    product_id = Column(Integer, primary_key=True, autoincrement=True)
    product_name = Column(String(100), nullable=False)
    price = Column(DECIMAL(10, 2), nullable=False)
    stock = Column(Integer, nullable=False, default=0)
    image_url = Column(String(255))
    seller_id = Column(Integer, ForeignKey('user.user_id'), nullable=False)
    
    seller = relationship("User", back_populates="products")