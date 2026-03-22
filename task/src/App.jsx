import React from "react";
import { Routes, Route } from "react-router";
import Navbar from "./Component/Navbar";
import Dashboard from "./Pages/Dashboard";
import Add from "./Pages/Add";
import Profile from "./auth/Profile";
import Login from "./auth/Login";
import Register from "./auth/Register";
import Taskslist from "./Pages/Taskslist";

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/tasks-list" element={<Taskslist />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/register" element={<Register />}></Route>
        <Route path="/profile" element={<Profile />}></Route>
        <Route path="/dashboard" element={<Dashboard />}></Route>
        <Route path="/add" element={<Add />}></Route>
      </Routes>
    </div>
  );
}

export default App;
