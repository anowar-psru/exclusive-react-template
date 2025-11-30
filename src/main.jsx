import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Wishlist from './components/Wishlist/Wishlist.jsx';
import MainRoot from './components/MainRoot/MainRoot.jsx';
import Cart from './components/Cart/Cart.jsx';
import Checkout from './components/Checkout/Checkout.jsx';
import Account from './components/Account/Account.jsx';
import Error from './components/Error/Error.jsx';
import Signup from './components/Signup/Signup.jsx';
import ProductDetails from './components/ProductDetails/ProductDetails.jsx';
import Login from './components/Login/Login.jsx';
const router = createBrowserRouter([
  {
    path: "/",
    Component: MainRoot,
    children: [
      { index: true, Component: App },
      { path: "contact", Component: Signup },
      { path: "wishlist", Component: Wishlist },
      { path: "cart", Component: Cart },
      { path: "checkout", Component: Checkout },
      { path: "account", Component: Account },
      { path: "error", Component: Error },
      { path: "signup", Component: Signup },
      { path: "signup/login", Component: Login },
      { path: "single_product", Component: ProductDetails },
    ],
  },
]);
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />,
  </StrictMode>,
)
