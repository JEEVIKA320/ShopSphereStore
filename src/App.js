import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Header from "./components/Header";

import Home from "./components/Home";
import Products from "./components/Products";
import About from "./components/About";

import Cart from "./components/Cart";
import Wishlist from "./components/Wishlist";

import Login from "./components/Login";
import Signup from "./components/Signup";

import AddEditProduct from "./components/AddEditProduct";
import ProductDetails from "./components/ProductDetails";

import Checkout from "./components/Checkout";
import Orders from "./components/Orders";

import Users from "./components/Users";

function App() {

  return (

    <BrowserRouter>

      <Header />

      <Routes>

        {/* HOME */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* PRODUCTS */}
        <Route
          path="/products"
          element={<Products />}
        />

        {/* PRODUCT DETAILS */}
        <Route
          path="/product/:id"
          element={<ProductDetails />}
        />

        {/* ADD PRODUCT */}
        <Route
          path="/add-product"
          element={<AddEditProduct />}
        />

        {/* EDIT PRODUCT */}
        <Route
          path="/add-product/:id"
          element={<AddEditProduct />}
        />

        {/* ABOUT */}
        <Route
          path="/about"
          element={<About />}
        />

        {/* CART */}
        <Route
          path="/cart"
          element={<Cart />}
        />

        {/* CHECKOUT */}
        <Route
          path="/checkout"
          element={<Checkout />}
        />

        {/* ORDERS */}
        <Route
          path="/orders"
          element={<Orders />}
        />

        {/* WISHLIST */}
        <Route
          path="/wishlist"
          element={<Wishlist />}
        />

        {/* LOGIN */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* SIGNUP */}
        <Route
          path="/signup"
          element={<Signup />}
        />

<Route
  path="/users"
  element={<Users />}
/>

      </Routes>

    </BrowserRouter>
  );
}

export default App;