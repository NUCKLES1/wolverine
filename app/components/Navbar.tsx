import React, { useEffect, useState } from "react";
import { IoIosMenu } from "react-icons/io";
import { LuSearch } from "react-icons/lu";
import { BiCart } from "react-icons/bi";
import { NavLink } from "react-router";
import { LiaTimesSolid } from "react-icons/lia";
import NavLinks from "./NavLinks";

const Navbar = () => {
  const [isStyled, setIsStyled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (isStyled) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isStyled]);

  const toggleStyle = () => {
    setIsStyled(!isStyled);
  };
  return (
    <div>
      <div className="w-full bg-white py-6 px-10 max-sm:px-4 fixed z-20 ">
        <div className="flex justify-between">
          <div
            className="text-bold text-xl gap-1 flex cursor-pointer"
            onClick={toggleStyle}
          >
            <IoIosMenu size={30} />
            <h1 className="max-sm:hidden">Menu</h1>
          </div>
          <div className="mt-2">
            <NavLink to="/">
              <img
                src="https://v1.abbacollections.com/_next/static/media/logo-black.55eff7c6.svg"
                alt=""
                width={60}
                height={60}
              />
            </NavLink>
          </div>
          <div className="flex gap-5 max-sm:gap-3">
            <div className="cursor-pointer">
              <LuSearch size={25} className="mt-1" />
            </div>
            <div className="lg:border border-gray-200 py-2 -mt-1 lg:px-4 rounded-xl cursor-pointer">
              <NavLink to="/shop">
                <BiCart size={25} />
              </NavLink>
            </div>
          </div>
        </div>
      </div>
      <div
        style={{
          width: isStyled ? (isMobile ? "105%" : "30%") : "0",
          opacity: isStyled ? "1" : "1",
          transition: "width 0.5s ease-in-out",
        }}
        className="absolute overflow-hidden bg-black bg-opacity-[0.5] -left-5 h-screen p-2 z-20 rounded-tr-3xl rounded-br-3xl"
      >
        <div className="w-full px-8 pt-6">
          <div
            onClick={toggleStyle}
            className="flex gap-3 text-white text-xl font-bold cursor-pointer"
          >
            <LiaTimesSolid size={30} />
            <button>Close</button>
          </div>
          <div>
            <NavLinks/>
          </div>
        </div>
      </div>
      <div
        style={{
          position: isStyled ? "fixed" : "absolute",
          opacity: isStyled ? "1" : "0",
          height: isStyled ? "100vh" : "0",
          display: isStyled ? "block" : "none",
          background:
            " linear-gradient(111deg, rgba(0, 0, 0, .8) 1.21%, rgba(0, 0, 0, .32))",
        }}
        onClick={toggleStyle}
        className="hidden
          top-0 left-0 z-10 w-full bg-[#00000078]"
      ></div>
    </div>
  );
};

export default Navbar;
