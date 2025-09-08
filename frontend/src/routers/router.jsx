import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../pages/Home";
import BookDetail from "../pages/BookDetail";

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
    ],
  },
]);

export default router;
