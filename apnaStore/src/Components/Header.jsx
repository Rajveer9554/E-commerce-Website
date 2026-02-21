import React from 'react';
import { NavLink,Link } from 'react-router-dom';
import { FaShoppingCart } from "react-icons/fa";
import Apnastorelogo from "../assets/Apnastorelogo.png";
import { useState } from 'react';
import { FaTimes } from "react-icons/fa";
import { FaBarsStaggered } from "react-icons/fa6";

function Header() {
const [menuOpen, setMenuOpen ]=useState(false);
const navlinkclass = ({isActive}) => isActive ?
    "text-indigo-600 font-semibold shadow-lg shadow-green-400 rounded-full px-2 py-1"
    : "text-gray-700 hover:text-indigo-400 rounded-full px-2 py-1 hover:shadow-red-500 hover:rounded-xl px-2 py-1 hover:shadow-lg";


  return (

    // navbar
    <nav className='w-full sticky top-0 z-50 bg-white shadow-md'>
      <div className='max-w-7xl flex items-center justify-between mx-1 md:mx-25   px-4  py-3'>
        {/* logo */}
        <NavLink
        to="/"
        >
          <img src={Apnastorelogo}  alt="ApnaStore Logo"
  className="  h-11 w-auto object-contain bg-transparent rounded-ee-full px-2 bg-linear-to-r from-purple-900 to-gray-400 shadow-purple-400 shadow-lg"/>
        </NavLink>
         
        {/* Desktop menu */}
        <ul className='hidden md:flex space-x-8 font-medium text-gray-700'>
          
          <li >
            <NavLink 
            to="/shoping"
            className={navlinkclass}>
            Shoping
            </NavLink>
          </li>
          
          <li className='hover:text-indigo-400 cursor-pointer rounded-full hover:shadow-indigo-400 hover:shadow-lg hover:bg-transparent px-2 py-1'>Room ToLet</li>
          <li className='hover:text-indigo-400 cursor-pointer rounded-full hover:shadow-amber-600 hover:shadow-lg hover:bg-transparent px-2 py-1'>FoodAdda</li>
        </ul>
         {/* right side (cart+login/signup) */}
         <div className='items-center space-x-10 hidden md:flex '>
          <button className='relative'>
           <FaShoppingCart className='text-2xl hover:animate-spin' />
           <span className='absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-between'>
            2
            </span>
          </button>
          {/* <button className='bg-indigo-600 px-3 py-1 rounded-e-full hover:bg-green-400 text-white'>
            Login
          </button> */}
         </div>

         {/* login +humburg */}
         <div className="flex items-center gap-4 ">
  
  {/* mobile login */}
  <button className="bg-indigo-600 px-3 py-1  text-sm md:text-xl rounded-full text-white hover:bg-green-400 ">
    <Link to="/signup">
    Login/SignUp
    </Link>
  </button>

  {/* hamburger */}
  <button
    className="text-2xl md:hidden "
    onClick={() => setMenuOpen(!menuOpen)}
  >
    {menuOpen ? <FaTimes /> : <FaBarsStaggered />}
  </button>

</div>
        
      </div>
      {/* mobile menu sirf jb open true ho */}
      {menuOpen && (
        <div className='md:hidden bg-white shadow-lg'>
          <ul className='flex flex-col items-center space-y-4 font-medium py-5'>
            <li className='hover:text-indigo-400'>Home</li>
          <li className='hover:text-indigo-400 '>Shoping</li>
          <li className='hover:text-indigo-400 '>Categories</li>
          <li className='hover:text-indigo-400 '>Room ToLet</li>
          <li className='hover:text-indigo-400 '>FoodAdda</li>
          <button className='flex items-center gap-2 relative'>
            <FaShoppingCart  className='text-2xl'/>
            <span className=' absolute -top-3 -right-4 text-black bg-red-500 rounded-full items-center justify-between text-xs w-5 h-5 '>
              2
            </span>
            
          </button>
          
          </ul>

        </div>
        
      )}
      

      
    </nav>
  )
}

export default Header
