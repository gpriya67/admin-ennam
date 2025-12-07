import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../component/Sidebar";
import Header from "../component/Header";

const Layout = () => {
  return (
    <div className="flex min-h-screen bg-gray-100 ">
     
      <Sidebar />

      {/* Main Content */}
      <div className="flex flex-1 flex-col md:ml-60 ">
        <Header />
        <main className="  p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
