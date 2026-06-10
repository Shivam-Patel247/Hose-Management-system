import React, { useEffect, useState } from "react";
import logo from "../assets/logo_dark.svg";
import menu from "../assets/menu_icon.svg";
import cross_icon from "../assets/cross_icon.svg";
const Navabar = () => {
  const [showMobaileMenu, SetshowMobaileMenu] = useState(false);
  useEffect(()=>{
    if(showMobaileMenu){
        document.body.style.overflow = 'hidden'
    }
    else{
        document.body.style.overflow = 'auto'
    }
    // return()=>{
    //     document.body.style.overflow = ''
    // }
  },[showMobaileMenu])
  return (
    <div className="absolute top-0 left-0 w-full z-10 ">
      {/* z-10 */}
      <div className="container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32 bg-transparent">
        <img src={logo} alt="" />
        <ul className="hidden md:flex gap-7 text-white">
          <a href="#Home" className="cursor-pointer hover:text-gray-400">
            Home
          </a>
          <a href="#About" className="cursor-pointer hover:text-gray-400">
            About
          </a>
          <a href="#Projects" className="cursor-pointer hover:text-gray-400">
            Projects
          </a>
          <a href="#Testimonails" className="cursor-pointer hover:text-gray-400">
            Testimonails
          </a>
        </ul>
        <button className="hidden md:block bg-white px-8 py-2 scale-95  rounded-full">
          Sign up
        </button>
        <img
          onClick={() => SetshowMobaileMenu(true)}
          src={menu}
          className="md:hidden w-7"
          alt=""
        />
      </div>
      {/* -----------Mobile Menu ------------- */}
      <div
        className={`md:hidden ${showMobaileMenu ? "fixed w-full" : "h-0 w-0"}  right-0 top-0 bg-white  bottom-0 overflow-hidden`}
      >
        <div className="flex justify-end p-6 cursor-pointer">
          <img onClick={()=> SetshowMobaileMenu(false)} src={cross_icon} className="w-6" alt="" />
        </div>
        <ul className="flex flex-col items-center gap-2  mt-5 px-5 font-medium">
          <a onClick={()=> SetshowMobaileMenu(false)} href="#Header" className="px-4 py-2 rounded-full inline-block">
            Home
          </a>
          <a onClick={()=> SetshowMobaileMenu(false)} href="#About" className="px-4 py-2 rounded-full inline-block">
            About
          </a>
          <a onClick={()=> SetshowMobaileMenu(false)} href="#About" className="px-4 py-2 rounded-full inline-block">
            About
          </a>
          <a onClick={()=> SetshowMobaileMenu(false)} href="#Projects" className="px-4 py-2 rounded-full inline-block">
            Projects
          </a>
          <a onClick={()=> SetshowMobaileMenu(false)}
            href="#Testimonails"
            className="px-4 py-2 rounded-full inline-block"
          >
            Testimonails
          </a>
        </ul>
      </div>
    </div>
  );
};

export default Navabar;
