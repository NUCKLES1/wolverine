import React from "react";
import { NavLink } from "react-router";

const NavLinks = () => {
  return (
    <div>
      <ul className="flex flex-col gap-6 text-white text-2xl font-medium mt-10 pl-12">
        <li>
          <NavLink to="/">Home</NavLink>
        </li>
        <li>
          <NavLink to="/shop">Shop</NavLink>
        </li>
        <li>
          <NavLink to="/collections">Collections</NavLink>
        </li>
        <li>
          <NavLink to="/about">About</NavLink>
        </li>
        <li>
          <NavLink to="/contact">Contact</NavLink>
        </li>
      </ul>
      <ul className="flex flex-col gap-3 text-white text-lg font-medium mt-10 pl-12">
        <li>
          My Account <span>Comming soon</span>
        </li>
        <li>
          Track Order <span>Comming soon</span>
        </li>
        <li>
          Size Guide <span>Comming soon</span>
        </li>
        <li>
          <NavLink to="/">Policies</NavLink>
        </li>
      </ul>
      <div className="text-white pl-12 mt-10">
        <a href="">twitter icon</a>
        <a href="">instagram icon</a>
      </div>
    </div>
  );
};

export default NavLinks;
