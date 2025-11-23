# from db import database


# class User(database.Model):
#     __tablename__ = 'user'


# id = database.Column(database.Integer, primary_key=True)
# first_name = database.Column(database.String(80), nullable=False)
# last_name = database.Column(database.String(80), nullable=False)
# email = database.Column(database.String(120), unique=True, nullable=False)
# password = database.Column(database.String(255), nullable=False)
# phone_number = database.Column(database.String(30))
# user_type = database.Column(database.String(30))


# def to_dict(self):
#     return {
#     "id": self.id,
#     "first_name": self.first_name,
#     "last_name": self.last_name,
#     "email": self.email,
#     "phone_number": self.phone_number,
#     "user_type": self.user_type,
#     }