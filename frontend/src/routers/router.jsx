// frontend/src/routers/router.jsx
import { createBrowserRouter } from "react-router-dom";
import App from "../App";

// Pages publiques (authentification)
import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";

// Pages admin
import HomeAdmin from "../pages/admin/HomeAdmin";
import BookDetail from "../components/BookDetail";
import BookForm from "../components/BookForm";
import BookUpdateAdmin from "../pages/admin/BookUpdateAdmin";
import HomePage from "../pages/users/HomePage";
import LoanPage from "../pages/users/LoanPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      // --- Auth ---
      {
        index: true,      
        element: <Login />,
      },
      {
        path: "login",   // alias
        element: <Login />,
      },
      {
        path: "signup",
        element: <Signup />,
      },

      // --- Admin CRUD ---
      {
        path: "admin",
        children: [
          {
            path: "home", // tableau de bord admin
            element: <HomeAdmin />,
          },
          {
            path: "books/:id", // détails livre
            element: <BookDetail />,
          },
          {
            path: "books/add", // ajout livre
            element: <BookForm />,
          },
          {
            path: "books/update/:id", // mise à jour livre
            element: <BookUpdateAdmin />,
          },
        ],
      },

      // --- User ---
      {
        path: "users",
        children: [
          {
            path: "home",
            element: <HomePage />,
          },
          {
            path: "books/:id", // détails livre
            element: <BookDetail />,
          },
          {
            path: "notifLoan/new/:bookId", // détails livre
            element: <LoanPage />,
          },
        ],
      },
    ],
  },
]);

export default router;
