import React from "react";
import { MdAddCall } from "react-icons/md";
import { IoMdNotificationsOutline } from "react-icons/io";

function Header() {
  return (
    <header className="flex justify-end items-center px-6 py-4 bg-white shadow">
      <div className="flex items-center gap-6">
       
        <button
         
          className="text-gray-600 hover:text-primary transition">
          <MdAddCall fontSize={24} />
        </button>

       
        <button
         
          className="text-gray-600 hover:text-primary transition">
          <IoMdNotificationsOutline fontSize={24} />
        </button>

        
        <div className="w-10 h-10 rounded-full p-1 ">
          <img
            src="/assets/logo.png"
            alt="logo"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </header>
  );
}

export default Header;
