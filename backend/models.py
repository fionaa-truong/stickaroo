from db import database

class User(database.Model):
    __tablename__ = "user"
    user_id = database.Column(database.Integer, primary_key=True, autoincrement=True)
    user_type = database.Column(database.String(50))
    name = database.Column(database.String(100))
    email = database.Column(database.String(100))
    phone_number = database.Column(database.String(20))
    password = database.Column(database.String(255))

class UserAddress(database.Model):
    __tablename__ = "user_address"
    user_id = database.Column(database.Integer, database.ForeignKey("user.user_id"), primary_key=True)
    address = database.Column(database.String(255), primary_key=True)