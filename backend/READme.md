# 📚 MongoDB Library Management System – Collections and Relationships

This document provides an overview of the main collections and their relationships for a **MongoDB-based library management system**. It includes examples of documents and normalization rules.

---

## 1️⃣ Main Collections and Their Purposes

### **1️⃣ Books**

- **Purpose:** Stores all available books in the library.  
- **Sample Document:**
```json
{
  "_id": ObjectId("64f..."),
  "title": "MongoDB for Beginners",
  "author": "Jean Dupont",
  "category": "Computer Science",
  "isbn": "978-1234567890",
  "publishedYear": 2023,
  "copies": 5
}
````

* **Normalization:** 1NF ✅ (atomic fields), 2NF & 3NF ✅ if no redundancy (no nested borrow lists directly inside the book).

---

### **2️⃣ Users**

* **Purpose:** Stores all library members and admin accounts.
* **Sample Document:**

```json
{
  "_id": ObjectId("64f..."),
  "name": "Alice Martin",
  "email": "alice@email.com",
  "password": "hashed_password",
  "role": "user", // or "admin"
  "createdAt": ISODate("2025-09-21T07:00:00Z"),
  "isActive": true
}
```

* **Normalization:** 1NF ✅ (all fields atomic), no book/loan redundancy → relations handled via `loans` or `reservations`.

---

### **3️⃣ Loans / Borrow**

* **Purpose:** Records each borrowing of a book by a user.
* **Sample Document:**

```json
{
  "_id": ObjectId("64f..."),
  "bookId": ObjectId("64f..."), // reference to books._id
  "userId": ObjectId("64f..."), // reference to users._id
  "dateBorrowed": ISODate("2025-09-20T09:00:00Z"),
  "dateDue": ISODate("2025-10-04T09:00:00Z"),
  "dateReturned": null, // null if not yet returned
  "status": "borrowed" // or "returned", "late"
}
```

* **Normalization:** 1NF ✅, 2NF ✅ (no derived data; borrow count calculated via aggregation), 3NF ✅ (no redundancy of user or book data).

---

### **4️⃣ Reservations**

* **Purpose:** Manages book reservations before borrowing.
* **Sample Document:**

```json
{
  "_id": ObjectId("64f..."),
  "bookId": ObjectId("64f..."),
  "userId": ObjectId("64f..."),
  "dateReserved": ISODate("2025-09-21T08:00:00Z"),
  "status": "pending" // or "fulfilled", "cancelled"
}
```

* **Normalization:** Same as `loans` (relations via ObjectId, no duplication).

---

### **5️⃣ Admins / Super-Admin**

* **Purpose:** Manage administrator accounts.

**Option 1: Single `users` collection with `role` field**

* `role: "admin"` or `"super-admin"` distinguishes the level.

**Option 2: Separate `admins` collection** (less common)

* Could contain only `email`, `password`, and `role`.

**Recommendation:** Use **a single `users` collection** → simplifies permissions and JWT authentication.

* **Sample Super-Admin Document:**

```json
{
  "_id": ObjectId("64f..."),
  "name": "Root Admin",
  "email": "root@library.com",
  "password": "hashed_password",
  "role": "super-admin",
  "createdAt": ISODate("2025-09-21T07:00:00Z")
}
```

---

## 2️⃣ Collection Relationships

* `loans.bookId` → `books._id`
* `loans.userId` → `users._id`
* `reservations.bookId` → `books._id`
* `reservations.userId` → `users._id`

> MongoDB does not support native joins, but relations can be handled using **lookup** in aggregation pipelines or via Mongoose `populate`.

---

## 3️⃣ Schematic Overview

```
users (_id, name, email, password, role)
   |--<loans>--| books (_id, title, author, category, copies)
   |--<reservations>--|
```

* `role = super-admin` → full access (manage users, books, and reports)
* `role = admin` → CRUD access on books/users + reports
* `role = user` → view books, borrow, and reserve

