
// import { Routes, Route, BrowserRouter } from "react-router-dom";
// import Home from "../pages/home/Home";
// import Login from "../pages/login/Login";
// import Property from "../pages/property/Property";
// import Motors from "../pages/motors/Motors";
// import ProductDetail from "../pages/productDetail/ProductDetail";
// import SearchBar from "../components/searchBar/SearchBar";
// import Category from "../pages/category/Category";
// import Sell from "../pages/sell/Sell";
// import Signup from "../pages/signup/Signup";

// export const Routing = () => {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Home />} />
//          <Route path="/login" element={<Login />} />
//          <Route path="/signup" element={<Signup />} />
//          <Route path="/motors" element={<Motors />} />
//          <Route path="/property" element={<Property />} />
//          <Route path="/product/:id" element={<ProductDetail />} />
//          <Route path="/searchBar" element={<SearchBar />} />
//          <Route path="/category/:category" element={<Category />} />
//          <Route path="/sell" element={<Sell />} />
//       </Routes>
//     </BrowserRouter>
//   );
// };

// export default Routing;





import { Routes, Route, BrowserRouter } from "react-router-dom";

import Home from "../pages/home/Home";
import Login from "../pages/login/Login";
import Signup from "../pages/signup/Signup";
import Property from "../pages/property/Property";
import Motors from "../pages/motors/Motors";
import ProductDetail from "../pages/productDetail/ProductDetail";
import SearchBar from "../components/searchBar/SearchBar";
import Category from "../pages/category/Category";
import Sell from "../pages/sell/Sell";

import ProtectedRoute from "../routing/PropectedRoute";

export const Routing = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/motors"
          element={
            <ProtectedRoute>
              <Motors />
            </ProtectedRoute>
          }
        />

        <Route
          path="/property"
          element={
            <ProtectedRoute>
              <Property />
            </ProtectedRoute>
          }
        />

        <Route
          path="/product/:id"
          element={
            <ProtectedRoute>
              <ProductDetail />
            </ProtectedRoute>
          }
        />

        <Route
          path="/searchBar"
          element={
            <ProtectedRoute>
              <SearchBar />
            </ProtectedRoute>
          }
        />

        <Route
          path="/category/:category"
          element={
            <ProtectedRoute>
              <Category />
            </ProtectedRoute>
          }
        />

        <Route
          path="/sell"
          element={
            <ProtectedRoute>
              <Sell />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default Routing;