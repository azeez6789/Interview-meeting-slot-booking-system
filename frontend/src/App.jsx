
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/home.jsx";
import Login from "./pages/login.jsx";
import Signup from "./pages/Signup.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Profile from "./pages/Profile.jsx";

function RequireAccount({ children }) {
  if (
    !sessionStorage.getItem("recruiterAccountId") ||
    !sessionStorage.getItem("recruiterAccountName")
  ) {
    return <Navigate to="/login" replace state={{ message: "Please log in to continue." }} />;
  }
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<RequireAccount><Dashboard /></RequireAccount>} />
        <Route path="/profile" element={<RequireAccount><Profile /></RequireAccount>} />
      </Routes>
    </BrowserRouter>
  );
}
