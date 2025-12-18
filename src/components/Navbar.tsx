import React from "react";
import { IoIosMenu } from "react-icons/io";
import { LuSearch } from "react-icons/lu";
import { BiCart } from "react-icons/bi";

const Navbar = () => {
  return (
    <div>
      <div className="w-full bg-white py-6 px-10 fixed">
        <div className="flex justify-between">
          <div className="text-bold text-xl gap-1 flex cursor-pointer">
            <IoIosMenu size={30} />
            <h1>Menu</h1>
          </div>
          <div className="mt-2">
            <img
              src="https://v1.abbacollections.com/_next/static/media/logo-black.55eff7c6.svg"
              alt=""
              width={60}
              height={60}
            />
          </div>
          <div className="flex gap-5">
            <div className="cursor-pointer">
            <LuSearch size={25} className="mt-1" />
            </div>
            <div className="border border-gray-200 py-2 -mt-1 px-4 rounded-xl cursor-pointer">
              <BiCart size={25} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
