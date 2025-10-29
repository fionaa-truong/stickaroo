# Stickaroo - CPSC 471 Project

## Overview

Stickaroo is an online marketplace where customers can purchase stickers and trinkets from independent artists. Similar to Etsy, the platform connects buyers and sellers through a user-friendly, intuitive shopping and selling experience. Customers can browse products, add items to their shopping cart, view their order information, and track their orders. Sellers can upload their products, manage product inventory, fulfil orders, and manage their own ‘store’ within the platform. The web app will support multiple sellers, shopping carts, and integrated in-app payments.

Our team is developing a database to manage the behind-the-scenes operations of the marketplace. This includes storing customer accounts, seller profiles, product listings, carts, orders, and payment information. Our vision is to integrate this database into a seamless Python-based web application where artists can showcase their designs and customers can easily browse and purchase products.

---

## Instructions

- Install [Docker Desktop](https://www.docker.com/products/docker-desktop/)

### VSCode Plugins:

- https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint
- https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode
- https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss
- https://marketplace.visualstudio.com/items/?itemName=ms-azuretools.vscode-docker

### 1. Running the Docker container

- Run the following in bash terminal:

```bash
docker compose up --build
```

- Alternatively, right click on the docker-compose.yml file and press "compose up"

### 3. Verify Container Status

```bash
docker ps
```

- There should be three Docker images with the respective container names:
  1. cpsc471-project-frontend -> react-frontend
  2. cpsc471-project-backend -> flask-backend
  3. mariadb:11 -> cpsc471-project-db-1

### 4. Accessing the React frontend and Flask API

- React frontend: http://localhost:3001
- Flask backend: http://localhost:5001

### 5. Running the MariaDB Image Container

- `docker exec -it cpsc471-project-db-1 mariadb -u myuser -p`
- The password for `myuser` can be found in the `.env` file
- It is best to avoid using the `root` user!

### 5.1. Viewing Databases/Tables

- `SHOW DATABASES;`
- `SHOW TABLES;`
- `DESCRIBE <table_name>;`

### 5.2 Switching to use a database

- `USE <database_name>`

### 6. Stopping Containers

- Run the following in bash terminal:

```bash
docker compose down
```

- Alternatively, right click on the docker-compose.yml file and press "compose down"

### Ensure that you _rebuild_ after changes to update the Docker images!

```bash
docker compose down
docker compose up
```

- DO NOT use the `-v` flag unless you want to _wipe_ the database
- Changing Flask code DOES NOT require the `--build` flag

## Instructions to use without Docker

### Requirements

- Python or Python3
- Install [Node.js](https://nodejs.org/en)
  - It is recommended to use v20 or higher. Check your version using node -v.
- yarn
  - Installing yarn:

```bash
   npm install --global yarn
```

### Backend Setup Instructions

#### 1. Clone the Repository

```bash
git clone git@csgit.ucalgary.ca:fiona.truong/cpsc471-project.git
cd cpsc471-project
```

#### 2. Create a Virtual Environment

```bash
python3 -m venv venv
```

#### 3. Activate Virtual Environment

**Windows**

```bash
venv\Scripts\activate
```

**Mac**

```bash
source venv/bin/activate
```

#### 4. Install Dependencies

```bash
pip install flask
```

#### 5. Run the App

```bash
python app.py
```

OR

```bash
python3 app.py
```

### Frontend Setup Instructions

#### 1. Install all project packages

```bash
yarn install
```

#### 2. Start the server

```bash
yarn start
```
