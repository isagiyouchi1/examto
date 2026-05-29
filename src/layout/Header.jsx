import React, { useState } from "react";
import { AiOutlineSearch, AiOutlineClose } from "react-icons/ai";
import { SlBasket } from "react-icons/sl";
import { FaBars } from "react-icons/fa";
import { BiUserCircle } from "react-icons/bi";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getKeyword } from "../redux/generelSlice";

export default function Header() {
  const [nav, setNav] = useState(false);
  const [announcement, setAnnouncement] = useState(true);
  const [keyword, setKeyword] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const carts = useSelector((state) => state.cart.carts) || [];

  const keywordFunc = (e) => {
    e.preventDefault();
    setKeyword("");
    dispatch(getKeyword(keyword));
    navigate(`/products?keyword=${keyword}`);
  };

  return (
    <div className="sticky top-0 z-50 bg-white shadow-sm">
      {}
      {announcement && (
        <div className="bg-black text-white text-xs text-center py-2 px-8 relative">
          Sign up and get 20% off to your first order.{" "}
          <a href="#" className="underline font-semibold">Sign Up Now</a>
          <button className="absolute right-3 top-1/2 -translate-y-1/2" onClick={() => setAnnouncement(false)}>
            <AiOutlineClose size={13} />
          </button>
        </div>
      )}

      {}
      <div className="flex items-center h-[60px] px-4 md:px-6 gap-3 max-w-[1400px] mx-auto">
        {}
        <button className="md:hidden text-xl" onClick={() => setNav(true)}>
          <FaBars />
        </button>

        {}
        <NavLink to="/" className="shrink-0">
          <h1 className="text-black font-extrabold text-xl md:text-2xl tracking-tight">SHOP.CO</h1>
        </NavLink>

        {}
        <nav className="hidden md:flex items-center gap-6 text-sm text-gray-600 font-medium ml-4">
          <div className="relative group">
            <button className="flex items-center gap-1 hover:text-black">Shop <span className="text-xs">▾</span></button>
            <div className="absolute top-full left-0 bg-white shadow-lg rounded-md py-2 w-36 hidden group-hover:block z-50">
              <NavLink to="/products" className="block px-4 py-2 hover:bg-gray-50 text-sm">All Products</NavLink>
            </div>
          </div>
          <NavLink to="/products" className="hover:text-black">On Sale</NavLink>
          <NavLink to="/products" className="hover:text-black">New Arrivals</NavLink>
          <NavLink to="/products" className="hover:text-black">Brands</NavLink>
        </nav>

        {}
        <form onSubmit={keywordFunc} className="hidden md:flex items-center bg-gray-100 rounded-full px-3 h-[40px] w-[260px] ml-auto">
          <AiOutlineSearch className="text-gray-400 shrink-0" size={18} />
          <input value={keyword} onChange={(e) => setKeyword(e.target.value)}
            type="text" className="bg-transparent outline-none text-sm pl-2 w-full placeholder-gray-400"
            placeholder="Search for products..." />
        </form>

        {}
        <div className="flex items-center gap-3 ml-auto md:ml-3">
          {}
          <button className="md:hidden" onClick={() => navigate("/products")}>
            <AiOutlineSearch size={22} />
          </button>
          <button className="relative" onClick={() => navigate("/cart")}>
            <SlBasket size={22} />
            {carts.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                {carts.length}
              </span>
            )}
          </button>
          <BiUserCircle size={24} className="cursor-pointer hidden md:block" />
        </div>
      </div>

      {}
      {nav && (
        <div className="fixed inset-0 z-50 flex">
          <div className="bg-black/40 flex-1" onClick={() => setNav(false)} />
          <div className="bg-white w-72 h-full absolute left-0 top-0 shadow-xl p-6 overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h1 className="font-extrabold text-xl">SHOP.CO</h1>
              <AiOutlineClose size={22} onClick={() => setNav(false)} className="cursor-pointer" />
            </div>
            <form onSubmit={(e) => { keywordFunc(e); setNav(false); }}
              className="flex items-center bg-gray-100 rounded-full px-3 h-[40px] mb-6">
              <AiOutlineSearch className="text-gray-400" size={16} />
              <input value={keyword} onChange={(e) => setKeyword(e.target.value)}
                type="text" className="bg-transparent outline-none text-sm pl-2 w-full" placeholder="Search..." />
            </form>
            <ul className="flex flex-col gap-5 text-base font-medium">
              <li><NavLink to="/" onClick={() => setNav(false)}>Home</NavLink></li>
              <li><NavLink to="/products" onClick={() => setNav(false)}>Shop</NavLink></li>
              <li><NavLink to="/products" onClick={() => setNav(false)}>On Sale</NavLink></li>
              <li><NavLink to="/products" onClick={() => setNav(false)}>New Arrivals</NavLink></li>
              <li><NavLink to="/products" onClick={() => setNav(false)}>Brands</NavLink></li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
