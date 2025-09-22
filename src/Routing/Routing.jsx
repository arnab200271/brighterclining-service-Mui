import React from "react";
import { Routes, Route, BrowserRouter as Router } from "react-router-dom";
import Header from "../Layout/Header";
import Home from "../Components/Home";
import Aboutmain from "../Components/Aboutus/Aboutmain";
import Footer from "../Layout/Footer";
import Services from "../Components/Service-Card/Services";
import Login from "../Components/Login/Login";
import Registreform from "../Components/Login/Register/Registreform";
import Review from "../Components/Review Form/Rivew";

import AdminPanel from "../Components/Adminpage/Admin";
const Routing = () => {
  return (
    <div>
      <Router>
        <Header></Header>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<Aboutmain />} />
          <Route path="/service" element={<Services />} />
          <Route path="/reg" element={<Registreform />} />
          <Route path="/login" element={<Login />} />
          <Route path="/review/:bookingId" element={<Review />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
        <Footer></Footer>
      </Router>
    </div>
  );
};

export default Routing;
