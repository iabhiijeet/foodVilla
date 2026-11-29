import { Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";
import "./App.css";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Cart from "./pages/Cart.jsx";
import Contact from "./pages/Contact.jsx";
import RestaurantMenu from "./pages/RestaurantMenu.jsx";
import Profile from "./pages/Profile.jsx";
import { CartProvider } from "./utils/CartContext.jsx";
import { ShimmerUI } from "./components/ShimmerUI.jsx";

const InstaMart = lazy(() => import("./pages/InstaMart.jsx"));

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
      <h1 className="text-6xl font-black text-orange-500">404</h1>
      <h2 className="text-2xl font-bold text-gray-800 mt-4">Page not found</h2>
      <p className="text-gray-500 mt-2">The page you're looking for doesn't exist.</p>
      <a href="/" className="mt-6 bg-orange-500 text-white px-8 py-3 rounded-full font-bold hover:bg-orange-600 transition-all shadow-lg">
        Back to home
      </a>
    </div>
  );
}

function App() {
  return (
    <CartProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />}>
            <Route path="profile" element={<Profile />} />
          </Route>
          <Route path="contact" element={<Contact />} />
          <Route path="cart" element={<Cart />} />
          <Route path="restaurant/:id" element={<RestaurantMenu />} />
          <Route
            path="instamart"
            element={
              <Suspense fallback={<ShimmerUI />}>
                <InstaMart />
              </Suspense>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </CartProvider>
  );
}

export default App;
