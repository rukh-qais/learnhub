import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Home from "../pages/Home.jsx";
import Courses from "../pages/Courses.jsx";
import CourseDetail from "../pages/CourseDetail.jsx";
import AuthPage from "../pages/AuthPage.jsx";

export default function AppRoutes() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));

  const signIn = ({ token, user }) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
    setUser(user);
  };
  const logout = () => { localStorage.clear(); setUser(null); };

  return (
    <>
      <Navbar user={user} onLogout={logout} />
      <main className="container py-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses user={user} />} />
          <Route path="/courses/:id" element={<CourseDetail user={user} />} />
          <Route path="/login" element={<AuthPage key="login" onAuth={signIn} />} />
          <Route path="/register" element={<AuthPage key="register" isRegister onAuth={signIn} />} />
        </Routes>
      </main>
    </>
  );
}
