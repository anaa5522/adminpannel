"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import {
  FaTachometerAlt,
  FaUsers,
  FaEnvelope,
  FaBox,
  FaShoppingCart,
  FaChevronDown,
  FaBars,
  FaTimes,
} from "react-icons/fa";

export default function Sidebar() {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopOpen, setDesktopOpen] = useState(false);
const sidebarRef = useRef(null);
	


  const menus = [
    {
      id: 1,
      title: "Customer",
      icon: <FaUsers />,
      subMenu: [
        {
          name: "View Customer",
          href: "/dashboard/viewcoustmer",
        },
      ],
    },
    {
      id: 2,
      title: "Enquiries",
      icon: <FaEnvelope />,
      subMenu: [
        {
          name: "All Enquiries",
          href: "/dashboard/enquiry",
        },
      ],
    },
    {
      id: 3,
      title: "Products",
      icon: <FaBox />,
      subMenu: [
        {
          name: "All Product",
          href: "/dashboard/allproduct",
        },
        {
          name: "Add Product",
          href: "/dashboard/addproduct",
        },
      ],
    },
    {
      id: 4,
      title: "Orders",
      icon: <FaShoppingCart />,
      subMenu: [
        {
          name: "All Orders",
          href: "/dashboard/order",
        },
      ],
    },
  ];

  const handleMenu = (id) => {
    setOpenMenu((prev) => (prev === id ? null : id));
  };
useEffect(() => {
  const handleClickOutside = (e) => {
    if (sidebarRef.current && !sidebarRef.current.contains(e.target)) {
      setDesktopOpen(false);
      setOpenMenu(null);
    }
  };

  document.addEventListener("mousedown", handleClickOutside);

  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, []);

  return (
    <>
      {/* ================= MOBILE HEADER ================= */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-20 bg-[#F6F2EA] border-b border-gray-300 flex items-center justify-between px-5 z-50">
        <img
          src="/Latiyal Logo Final.png"
          alt="Logo"
          className="w-32 object-contain"
        />
	 <button
	    onClick={() => setMobileOpen(!mobileOpen)}
	    className="text-2xl text-black"
	  >
  	  {mobileOpen ? <FaTimes /> : <FaBars />}
	  </button>

      
      </header>

      {/* ================= MOBILE MENU ================= */}
      {mobileOpen && (
        <div className="lg:hidden fixed top-20 left-0 w-full bg-[#F6F2EA] z-40 border-b border-gray-300 shadow-lg">
          <div className="p-4 space-y-3">

            <Link
              href="/dashboard/dasboardpage"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-4 p-4 rounded-xl bg-[#FCB13B] text-white"
            >
              <FaTachometerAlt />
              <span>Dashboard</span>
            </Link>

            {menus.map((item) => (
              <div key={item.id}>
               <button
			  onClick={(e) => {
	    		e.stopPropagation();
	   	 handleMenu(item.id);
	 	 }}
		  className="w-full flex items-center justify-between p-4 rounded-xl bg-[#FCB13B] text-white"
		>
                  <div className="flex items-center gap-4">
                    {item.icon}
                    <span>{item.title}</span>
                  </div>

                  <FaChevronDown
                    className={`transition-transform duration-300 ${
                      openMenu === item.id ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  className={`grid transition-all duration-300 ${
                    openMenu === item.id
                      ? "grid-rows-[1fr]"
                      : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    {item.subMenu.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-2 ml-8 py-3 px-3 rounded-lg text-black hover:text-[#FCB13B]"
                      >
                        <span>•</span>
                        <span>{sub.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= DESKTOP SIDEBAR ================= */}
	<aside
  ref={sidebarRef}
  className={`hidden lg:flex fixed top-0 left-0 h-screen bg-[#F6F2EA] border-r border-gray-300 flex-col overflow-y-auto z-40 transition-all duration-300 ${
    desktopOpen ? "w-72" : "w-20"
  }`}
>
	
	
	
	
        {/* TOP */}
	<div className="p-4 border-b flex items-center justify-between gap-4">
          {desktopOpen && (
            <img
              src="/Latiyal Logo Final.png"
              alt="Logo"
              className="w-32 object-contain"
		/>
          )}
		<button
  onClick={() => {
    setDesktopOpen((prev) => {
      if (prev) {
        setOpenMenu(null);
      }
      return !prev;
    });
  }}
  className="p-2 rounded-lg bg-[#FCB13B] text-white"
>
  <FaBars />
</button>      	
        </div>

        {/* MENU */}
        <div className="p-4 space-y-3">

          {/* Dashboard */}
          <Link
            href="/dashboard/dasboardpage"
            className={`flex items-center rounded-xl bg-[#FCB13B] text-white p-4 ${
              desktopOpen
                ? "gap-4 justify-start"
                : "justify-center"
            }`}
          >
            <FaTachometerAlt />

            {desktopOpen && (
              <span>Dashboard</span>
            )}
          </Link>

          {/* Dynamic Menus */}
          {menus.map((item) => (
            <div key={item.id}>
       			<button
  onClick={(e) => {
    e.stopPropagation();
    handleMenu(item.id);
  }}
  className={`w-full flex items-center rounded-xl bg-[#FCB13B] text-white p-4 ${
    desktopOpen ? "justify-between" : "justify-center"
  }`}
>
                <div
                  className={`flex items-center ${
                    desktopOpen
                      ? "gap-4"
                      : ""
                  }`}
                >
                  {item.icon}

                  {desktopOpen && (
                    <span>{item.title}</span>
                  )}
                </div>

                {desktopOpen && (
                  <FaChevronDown
                    className={`transition-transform duration-300 ${
                      openMenu === item.id
                        ? "rotate-180"
                        : ""
                    }`}
                  />
                )}
              </button>

              <div
  className={`grid transition-all duration-300 ${
    desktopOpen && openMenu === item.id
      ? "grid-rows-[1fr]"
      : "grid-rows-[0fr]"
  }`}
>
                  <div className="overflow-hidden">
                    {item.subMenu.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className="flex items-center gap-2 ml-8 py-3 px-3 rounded-lg text-black hover:text-[#FCB13B] hover:translate-x-2 transition-all"
                      >
                        <span>•</span>
                        <span>{sub.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              
            </div>
          ))}
        </div>
      </aside>
    </>
  );
}
