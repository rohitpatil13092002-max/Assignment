import { Route, Routes } from "react-router-dom";

import MyNavbare from "./components/Navbar";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Products from "./pages/Products";
import "bootstrap/dist/css/bootstrap.min.css";
const App = () => {
  return (
    <div>
      <MyNavbare />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/addproduct" element={<Products />} />
        <Route path="" element={<Home />} />
      </Routes>
    </div>
  );
};

export default App;
