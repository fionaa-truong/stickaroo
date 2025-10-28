# Stickaroo - CPSC 471 Project

## Overview

Stickaroo is an online marketplace where customers can purchase stickers and trinkets from independent artists. Similar to Etsy, the platform connects buyers and sellers through a user-friendly, intuitive shopping and selling experience. Customers can browse products, add items to their shopping cart, view their order information, and track their orders. Sellers can upload their products, manage product inventory, fulfil orders, and manage their own ‘store’ within the platform. The web app will support multiple sellers, shopping carts, and integrated in-app payments.

Our team is developing a database to manage the behind-the-scenes operations of the marketplace. This includes storing customer accounts, seller profiles, product listings, carts, orders, and payment information. Our vision is to integrate this database into a seamless Python-based web application where artists can showcase their designs and customers can easily browse and purchase products.

---

## Requirements

- Python or Python3
- Node.js
  - Install here: https://nodejs.org/en
  - It is recommended to use v20 or higher. Check your version using node -v.
- yarn
  - Installing yarn:

```bash
   npm install --global yarn
```

## Backend Setup Instructions

### 1. Clone the Repository

```bash
git clone git@csgit.ucalgary.ca:fiona.truong/cpsc471-project.git
cd cpsc471-project
```

### 2. Create a Virtual Environment

```bash
python3 -m venv venv
```

### 3. Activate Virtual Environment

**Windows**

```bash
venv\Scripts\activate
```

**Mac**

```bash
source venv/bin/activate
```

### 4. Install Dependencies

```bash
pip install flask
```

### 5. Run the App

```bash
python app.py
```

OR

```bash
python3 app.py
```

## Frontend Setup Instructions

### 1. Start the server

```bash
yarn start
```

## Development Instructions

### VSCode Plugins:

- https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint
- https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode
- https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss
- https://marketplace.visualstudio.com/items/?itemName=ms-azuretools.vscode-docker

### 1. Database Credentials

- Create a .env file in the project root for the database credentials:
  - DB_HOST=""
  - DB_ROOT_PASSWORD=""
  - DB_NAME=""
  - DB_USER=""
  - DB_PASSWORD=""

### 2. Running the Docker container

- Run the following in bash terminal:

```bash
docker compose up --build
```

- Alternatively, right click on the docker-compose.yml file and press "compose up"

### 3. Verify Container Status

```bash
docker ps
```

### 4. Accessing the React frontend and Flask API

- React frontend: http://localhost:3001
- Flask backend: http://localhost:5001/api/db-test

### 5. Stopping Containers

- Run the following in bash terminal:

```bash
docker compose down
```

- Alternatively, right click on the docker-compose.yml file and press "compose down -v"

### Ensure that you _rebuild_ after changes to update the Docker images!
