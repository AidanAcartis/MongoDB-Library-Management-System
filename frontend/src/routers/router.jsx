import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../pages/admin/Home";
import BookDetail from "../pages/admin/BookDetail";
import BookForm from "../components/BookForm";
import BookUpdate from "../pages/admin/BookUpdate";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",       // Page principale avec formulaire + liste
        element: <Home />,
      },
      {
        path: "/books/:id", // Page détail livre
        element: <BookDetail />,
      },
      {
        path: "/books/add",
        element: <BookForm />
      },
      {
        path: "/books/update/:id",
        element: <BookUpdate />
      }

    ],
  },
]);

export default router;
