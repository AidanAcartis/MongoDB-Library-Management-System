# 📚 Library Management System

A full-featured library management project using **React (frontend)**, **Node.js + Express (backend)**, and **MongoDB with replica set** for storing books, users, and loans.

---

## 🚀 Main Features

* Add, view, edit, and delete books.
* Upload and display book covers (`coverImage`).
* Filter and search books by category, availability, title, or author.
* Paginate book lists.
* Manage users (active/inactive) and view statistics.
* Manage loans and overdue returns with statistics.
* Interactive dashboards with modern charts:

  * LineChart, BarChart, PieChart.
  * Labels, legends, percentages.
  * Filter data by **day / week / month / year**.
* Data stored in **MongoDB with replication** (write on primary, read from secondaries).

---

## 🏗️ Architecture

```
📂 project-root
 ├── 📂 backend
 │   ├── server.js                 # Backend entry point
 │   ├── app.js                    # Express configuration (middlewares, routes, CORS, static files)
 │   ├── 📂 config
 │   │    └── db.js                # MongoDB connection (replica set)
 │   ├── 📂 models
 │   │    ├── Book.js              # Mongoose schema for books
 │   │    ├── User.js              # Mongoose schema for users
 │   │    └── Loan.js              # Mongoose schema for loans
 │   ├── 📂 controllers
 │   │    ├── bookController.js    # Book CRUD logic
 │   │    ├── userController.js    # User CRUD logic
 │   │    └── loanController.js    # Loan CRUD logic
 │   ├── 📂 routes
 │   │    ├── bookRoutes.js        # REST endpoints + Multer (image upload)
 │   │    ├── userRoutes.js        # User endpoints
 │   │    └── loanRoutes.js        # Loan endpoints
 │   └── 📂 public/uploads          # Uploaded images
 │
 ├── 📂 frontend
 │   ├── 📂 src
 │   │    ├── components
 │   │    │    ├── SearchBar.jsx
 │   │    │    └── Stats/           # Components for statistics charts
 │   │    │        ├── BooksStats.jsx
 │   │    │        ├── UsersStats.jsx
 │   │    │        └── LoansStats.jsx
 │   │    ├── pages
 │   │    │    ├── BookList.jsx
 │   │    │    ├── BookUpdate.jsx
 │   │    │    ├── BookAdd.jsx
 │   │    │    └── BookDetails.jsx
 │   │    ├── utils
 │   │    │    ├── api.js            # API functions (fetch, create, update, delete)
 │   │    │    └── getImgUrl.js      # Generates full image URL
 │   │    └── App.jsx                # Frontend routes
 │   └── public
 │        └── index.html
 │
 ├── 📂 mongo
 │   ├── data/db1                     # ReplicaSet data - Primary
 │   ├── data/db2                     # ReplicaSet data - Secondary 1
 │   └── data/db3                     # ReplicaSet data - Secondary 2
 │
 ├── README.md
 └── package.json
```

---

## ⚙️ Installation & Running

### 1. Clone the project

```bash
git clone <repo-url>
cd project-root
```

### 2. Start the **backend**

```bash
cd backend
npm install
npm start
```

👉 Backend runs on **[http://localhost:5000](http://localhost:5000)**

* REST APIs: `/api/books`, `/api/users`, `/api/loans`
* Images: `/uploads/<filename>`

### 3. Start the **frontend**

```bash
cd frontend
npm install
npm start
```

👉 Frontend runs on **[http://localhost:3000](http://localhost:3000)**

* Interactive dashboards for books, users, and loans.
* Ability to filter statistics **per day / week / month / year**.

### 4. Run MongoDB with replica set

```yaml
replication:
  replSetName: "rs0"
storage:
  dbPath: /path/to/mongo/data/db1
net:
  bindIp: 127.0.0.1
  port: 27017
```

```bash
mongod --port 27017 --dbpath ./mongo/data/db1 --replSet rs0
mongod --port 27018 --dbpath ./mongo/data/db2 --replSet rs0
mongod --port 27019 --dbpath ./mongo/data/db3 --replSet rs0
```

Initialize the replica set:

```bash
mongosh --port 27017
rs.initiate({
  _id: "rs0",
  members: [
    { _id: 0, host: "localhost:27017" },
    { _id: 1, host: "localhost:27018" },
    { _id: 2, host: "localhost:27019" }
  ]
})
```

Check replica set status:

```bash
rs.status()
```

---

## 🔗 API Endpoints

| Method | Endpoint         | Description                |
| ------ | ---------------- | -------------------------- |
| GET    | `/api/books`     | Get all books              |
| GET    | `/api/books/:id` | Get a book by ID           |
| POST   | `/api/books`     | Create a book (with image) |
| PUT    | `/api/books/:id` | Update a book (with image) |
| DELETE | `/api/books/:id` | Delete a book              |
| GET    | `/api/users`     | Get all users              |
| GET    | `/api/users/:id` | Get a user by ID           |
| POST   | `/api/users`     | Create a user              |
| PUT    | `/api/users/:id` | Update a user              |
| DELETE | `/api/users/:id` | Delete a user              |
| GET    | `/api/loans`     | Get all loans              |
| GET    | `/api/loans/:id` | Get a loan by ID           |
| POST   | `/api/loans`     | Create a loan              |
| PUT    | `/api/loans/:id` | Update a loan              |
| DELETE | `/api/loans/:id` | Delete a loan              |

---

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
