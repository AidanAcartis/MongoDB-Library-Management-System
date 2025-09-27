// frontend/src/routers/router.jsx
import { createBrowserRouter } from "react-router-dom";
import App from "../App";

// Public pages (authentification)
import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";
import BookDetail from "../components/BookDetail";

// Admin pages
import NotifsPage from "../pages/admin/NotifPage";
import NotifDetails from "../pages/admin/NotifDetails";
import HomeAdmin from "../pages/admin/HomeAdmin";
import Dashboard from "../pages/admin/Dashboard";
import GraphLoan from "../components/Rapports/GraphLoan";
import BookDetailA from "../pages/admin/BookDetailA";
import PageBookForm from "../pages/admin/PageBookForm";
import PageBookUpdate from "../pages/admin/PageBookUpdate";

// User pages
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
            path: "home", // Admin dashboard
            element: <HomeAdmin />,
          },
          {
            path: "reports",
            element: <Dashboard />,   // Reports & Stats
            children: [
              // { path: "books", element: <Graph /> },
              { path: "loans", element: <GraphLoan /> },
              // { path: "users", element: <UsersReport /> },
              // { path: "trends", element: <TrendsReport /> },
              // { path: "alerts", element: <AlertsReport /> },
            ],
          },
          
          {
            path: "books/:id", // book details
            element: <BookDetailA />,
          },
          {
            path: "books/add", // add book
            element: <PageBookForm />,
          },
          {
            path: "books/update/:id", // book update
            element: <PageBookUpdate />,
          },
          {
            path: "notifs",
            element: <NotifsPage />,
          },
          {
            path: "notifDetail/:id",
            element: <NotifDetails />,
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
            path: "books/:id", // book details
            element: <BookDetail />,
          },
          {
            path: "notifLoan/new/:bookId", // book borrowing
            element: <LoanPage />,
          },
        ],
      },
    ],
  },
]);

export default router;
