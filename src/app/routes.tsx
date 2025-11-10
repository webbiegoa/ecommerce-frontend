import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ShopPage from "@/modules/shop/pages/ShopPage";

const router = createBrowserRouter([
  { path: "/", element: <ShopPage /> }
]);

export default function AppRoutes() {
  return <RouterProvider router={router} />;
}
