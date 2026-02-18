import { Routes, Route, Navigate } from "react-router-dom";
import Cart from "./Pages/Cart"
import Login from "./Pages/Login"
import Register from "./Pages/Register"
import Dashboard from "./Pages/Dashboard"
import Product from "./Pages/Product"
import Profile from "./Pages/Profile"
import ProtectedRoute from "./routes/ProtectedRoute";

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>} />
        <Route path="/product" element={
          <ProtectedRoute>
            <Product />
          </ProtectedRoute>} />
        <Route path="/profile" element={
          <ProtectedRoute><Profile />
          </ProtectedRoute>} />
        <Route path="/cart" element={<ProtectedRoute><Cart />
        </ProtectedRoute>} />
      </Routes>
    </>
  )
}

export default App
