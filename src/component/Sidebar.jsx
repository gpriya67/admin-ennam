import React, { useState } from "react";
import { menuData } from "../data/item";
import { NavLink } from "react-router-dom";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";

const Sidebar = () => {
  const [menuOpen, setMenuOpen] = useState(null);

  const toggleMenu = (id) => {
    setMenuOpen(menuOpen === id ? null : id);
  };

  return (
    <div>
      {/* Desktop Sidebar */}
      <div className="hidden md:flex fixed top-0 left-0 h-screen w-60 bg-white border-r border-gray-200 text-primary flex-col">
        {/* Logo Section */}
        <div className="flex justify-center items-center mt-6 flex-col">
          <div className="w-20 h-auto">
            <img src="/assets/logo.png" alt="logo" className="w-full h-auto" />
          </div>
          <div className="w-20 h-auto mt-2">
            <img src="/assets/azero.png" alt="azero" className="w-full h-auto" />
          </div>
        </div>

        {/* Menu Items */}
        <div className="flex flex-col mt-10 ">
          {menuData.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                onClick={() => item.children && toggleMenu(item.id)}
                key={i}
                className="flex flex-col"
              >
                <div className="flex items-center justify-between">
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `flex items-center w-full py-2  gap-3 mb-3 cursor-pointer transition-all duration-200 
                      ${
                        isActive
                          ? "bg-secondary text-primary font-medium "
                          : "text-gray-700 hover:bg-gray-100 hover:text-primary"
                      }`
                    }
                  >
                    <Icon fontSize={22} className="ml-3 " />
                    <span className="text-sm">{item.name}</span>
                    {item.children && (
                      <span className="mr-5 ml-auto hover:text-primary ">
                        {menuOpen === item.id ? (
                          <IoIosArrowUp className="text-gray-500" />
                        ) : (
                          <IoIosArrowDown className="text-gray-500" />
                        )}
                      </span>
                    )}
                  </NavLink>
                </div>

                {/* Sub Menu */}
                {item.children && menuOpen === item.id && (
                  <div className="ml-8 mt-1 flex flex-col gap-1">
                    {item.children.map((sub, j) => {
                      const SubIcon = sub.icon;
                      return (
                        <NavLink
                          key={j}
                          to={sub.path}
                          className={({ isActive }) =>
                            `flex items-center gap-2 py-2 px-3 rounded-md text-sm transition-all duration-200
                            ${
                              isActive
                                ? "bg-primary text-white shadow-sm"
                                : "text-gray-600 hover:bg-gray-100 hover:text-primary"
                            }`
                          }
                        >
                          <SubIcon fontSize={16} />
                          <span>{sub.name}</span>
                        </NavLink>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t  z-50">
        <div className="flex justify-around items-center py-2">
          {menuData.map((item, i) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={i}
                to={item.path}
                className={({ isActive }) =>
                  `flex flex-col items-center px-2 py-1 transition-all duration-200
                  ${
                    isActive
                      ? "text-primary font-medium"
                      : "text-gray-600 hover:text-primary"
                  }`
                }
              >
                <Icon fontSize={22} />
              {/*   <span className="text-[11px] mt-1">{item.name}</span> */}
              </NavLink>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
