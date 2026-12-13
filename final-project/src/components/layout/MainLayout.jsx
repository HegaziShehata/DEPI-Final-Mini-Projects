import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

function MainLayout() {
  const { pathname } = useLocation();
  return (
    <>
      <Navbar />

      <main key={pathname} className="page-enter">
        <Outlet />
      </main>

      <Footer />
    </>
  );
}

export default MainLayout;
