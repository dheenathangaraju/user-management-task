import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import UserDetails from "./pages/UserDetails"
import EditUser from "./pages/EditUser"
import UserCard from "./components/UserCard"
import AddUser from "./pages/AddUser";
import ProtectedRoute from "./components/ProtectedRoute";
import './index.css'
import image from './assets/image333.avif'
function App() {
  console.log("app....")
  return (
  
    <Routes>
      <Route path="/login" element={<Login key='login' />} />
      <Route path="/dashboard" element={<ProtectedRoute> <Dashboard /></ProtectedRoute>} />
      <Route path="/users" element={<ProtectedRoute> <Users /> </ProtectedRoute>} />
      <Route path="/UserDetails/:id" element={<UserDetails />} />
      <Route path="/EditUser/:id" element={<EditUser />} />
      <Route path="/UserCard" element={<UserCard />} />
      <Route path="addUser" element={<AddUser />} />
      <Route path="/" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
