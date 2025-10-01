# 📚 MongoDB Library Management Application

This is a small application designed for experimentation with **MongoDB** in the context of a library management system.  
It was originally created as a coursework project. 
REALLY NOT RESPONSIVE

The MongoDB database runs on a **replica set** named `rs0`.

---

## 🏗 Replica Set Setup

### HOW TO BUILD THIS REPLICA SET STRUCTURE

The project uses a simple 2-node replica set for MongoDB. To set it up:

1. Create the data directories for each node:
```bash
mkdir -p ../mongo/data/db1 ../mongo/data/db2
````

2. Set the environment variables:

```bash
MONGO_URI=mongodb://localhost:27017,localhost:27018/libraryDB?replicaSet=rs0
PORT=5000
```

3. Remove old lock files and sockets if present:

```bash
rm -f ../../mongo/data/db1/mongod.lock
rm -f ../../mongo/data/db2/mongod.lock
sudo rm /tmp/mongodb-27017.sock
```

4. Start the replica set nodes:

```bash
mongod --port 27017 --dbpath ../../mongo/data/db1 --replSet rs0
mongod --port 27018 --dbpath ../../mongo/data/db2 --replSet rs0
```

5. To stop the nodes:

```bash
mongod --port 27017 --dbpath ../../mongo/data/db1 --shutdown
mongod --port 27018 --dbpath ../../mongo/data/db2 --shutdown
```

---

## 🚀 Starting the Application

* Navigate to the backend folder and install dependencies:

```bash
cd backend
npm install
node server.js
```

* Navigate to the frontend folder and install dependencies:

```bash
cd frontend
npm install
npm run dev
```

---

## 🧑‍💻 Creating and Configuring a Super-Admin

### HOW TO ADD AND CONFIGURE THE SUPER-ADMIN IN THE DATABASE

To experiment with admin functionalities, you must first create a super-admin directly in the database:

1. Connect to the MongoDB replica set:

```bash
mongo --port 27017
```

2. Initialize the replica set (if not done already):

```javascript
rs.initiate()
```

3. Switch to the `libraryDB`:

```javascript
use libraryDB
```

4. Insert the super-admin user:

```javascript
db.users.insertOne({
  name: "admin-root",
  firstname: "super-admin",
  email: "root@library.com",
  password: "<bcrypt-hashed-password>",
  role: "super-admin",
  isActive: true
});
```

5. Verify the user exists:

```javascript
db.users.find();
```

* Only regular users can sign up through the frontend; the super-admin must be added manually.

---

## 🔐 Admin Login

* Admin login is possible via the frontend login page.
* Only super-admins or admin accounts created in the database can log in.

---

## 📂 Database Collections

### WHAT TABLES EXIST

```javascript
rs0 [direct: primary] libraryDB> show collections;
```

* `books` – contains the list of books
* `loans` – contains borrowed books
* `notifications` – user notifications
* `notifs` – admin notifications
* `users` – information about users

---

## 👥 User Functionalities

* Sign up
* Log in
* Borrow a book
* View list of books
* View book details
* Reserve a book

---

## 🛠 Admin Functionalities

* Log in
* Add a new book
* View books
* Delete a book
* Update a book
* View book details
* Approve or reject a user's loan request
* Confirm that a user returned a book
* Notify a user to return a borrowed book
* View statistics on books, loans, and users

---

## 🏗 Project Structure

### Root Structure

```
book-store/
├─ backend/
├─ frontend/
├─ file.txt
└─ README.md
```

### Backend

```
backend/
├─ app.js
├─ server.js
├─ hash.js
├─ package.json
├─ package-lock.json
├─ start_mongo_replicat.sh
├─ stop_mongo_replicat.sh
├─ config/
├─ controllers/
│  ├─ authController.js
│  ├─ bookController.js
│  ├─ loanController.js
│  ├─ notifController.js
│  ├─ notificationController.js
│  └─ userController.js
├─ middlewares/
├─ models/
├─ routes/
│  ├─ authRoutes.js
│  ├─ bookRoutes.js
│  ├─ loanRoutes.js
│  ├─ notificationRoutes.js
│  ├─ notifRoutes.js
│  └─ userRoutes.js
├─ utils/
└─ public/
```

### Frontend

```
frontend/
├─ index.html
├─ package.json
├─ package-lock.json
├─ vite.config.js
├─ eslint.config.js
├─ node_modules/
├─ public/
└─ src/
   ├─ App.jsx
   ├─ App.css
   ├─ index.css
   ├─ main.jsx
   ├─ assets/
   ├─ components/
   │  ├─ BookDetail.jsx
   │  ├─ BookForm.jsx
   │  ├─ Header.jsx
   │  ├─ Rapports/
   │  │  ├─ Analyse.jsx
   │  │  ├─ BooksStats.jsx
   │  │  ├─ Category.jsx
   │  │  ├─ GraphLoan.jsx
   │  │  ├─ Histogramme.jsx
   │  │  ├─ LoansStats.jsx
   │  │  ├─ NavBar.jsx
   │  │  ├─ StatsCard.jsx
   │  │  └─ Top5.jsx
   │  └─ SearchBar.jsx
   ├─ pages/
   │  ├─ admin/
   │  │  ├─ BookManage.jsx
   │  │  ├─ BookUpdateAdmin.jsx
   │  │  ├─ HeaderAdmin.jsx
   │  │  ├─ Loans.jsx
   │  │  ├─ Notifs/
   │  │  ├─ Pages/
   │  │  └─ Users.jsx
   │  ├─ auth/
   │  │  ├─ Login.jsx
   │  │  └─ Signup.jsx
   │  └─ users/
   │     ├─ BookList.jsx
   │     ├─ HomePage.jsx
   │     ├─ LoanPage.jsx
   │     └─ Reservations.jsx
   └─ utils/
      ├─ api/
      │  ├─ books.js
      │  ├─ loans.js
      │  ├─ notification.js
      │  ├─ notifs.js
      │  ├─ reservations.js
      │  └─ users.js
      ├─ baseURL.js
      └─ getImgUrl.js
```

## 📊 Dashboards & Visualizations

* **BooksStats.jsx**: book distribution by category, availability, top authors, monthly additions.
* **UsersStats.jsx**: monthly registrations, active vs inactive users.
* **LoansStats.jsx**: loans and late returns per day/week/month/year.
* Modern charts: **LineChart, BarChart, PieChart** with labels, legends, and percentages.
* Each chart includes an **interpretation in English with emoji**.
* Users can **switch between different timeframes** to update charts dynamically.

---

## 🔄 Data Flow

1. Users interact with the **React frontend**.
2. Requests go to the **Express backend** (REST API).
3. Images are stored in `backend/public/uploads`.
4. Books, users, and loans are stored in **MongoDB (replication enabled)**:

   * Writes on **primary**.
   * Reads optimized from **secondaries**.
5. Dashboards show **dynamic statistics**, updating automatically based on selected timeframes (per day / week / month / year).

---
