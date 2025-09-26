import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route,Routes, Navigate } from "react-router-dom";
import "./index.css";

import Home from "./components/Home";
import Login from "./components/Login";
import Signup from "./components/SignUp";
import ProtectedRoute from "./components/ProtectedRoute";

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
    <Route path="/" element={<Navigate to='/login'/>} />
    <Route path="/login" element={<Login/>} />
    <Route path="/signup" element={<Signup/>} />

    
    <Route path="/home/*" element={
      <ProtectedRoute>
        <Home />
      </ProtectedRoute>
      } />
    </Routes>
  </BrowserRouter>
)