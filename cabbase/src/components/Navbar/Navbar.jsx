import React from 'react'
import Logo from "../../assets/logo.png"
import { CiHeart } from "react-icons/ci";
import { CiUser } from "react-icons/ci";
import { CiShoppingCart } from "react-icons/ci";

const Navbar = () => {
  return (
  <section className='bg-white py-10'>
   <div className='container items-center' >
   <div className='grid grid-5'>
    <div className='col-span-1' >
    <img src={Logo} alt="Logo"/>
    </div>
   
   <div className='col-span-3 flex item-center gap-3' >
    <div className='flex item-center' >
        <ul className='flex items-center gap-12' >
            <li><a className='text-[16px]font-semibold hover:text-green-400 transition-all easy-in-out' href='#' >Home</a></li>
            <li><a className='text-[16px]font-semibold hover:text-green-400 transition-all easy-in-out' href='#' >About</a></li>
            <li><a className='text-[16px]font-semibold hover:text-green-400 transition-all easy-in-out' href='#' >Shop</a></li>
            <li><a className='text-[16px]font-semibold hover:text-green-400 transition-all easy-in-out' href='#' >Pages</a></li>
            <li><a className='text-[16px]font-semibold hover:text-green-400 transition-all easy-in-out' href='#' >Blog</a></li>
            <li><a className='text-[16px]font-semibold hover:text-green-400 transition-all easy-in-out' href='#' >Contact</a></li>
        </ul>
      </div>
   </div>
   <div className='flex items-center gap-5' >
 <CiHeart size={30} className='p-2 bg-green-300 text-green-500 rounded-full hover:bg-green-600 hover:text-white transition-all easy-in-out courser-pointer ' />
 <CiUser size={30} className='p-2 bg-green-300 text-green-500 rounded-full hover:bg-green-600 hover:text-white transition-all easy-in-out courser-pointer '  />
 <CiShoppingCart size={30} className='p-2 bg-green-200 text-green-500 rounded-full hover:bg-green-600 transition-all easy-in-out courser-pointer'/>
   </div>
 
   </div>
   <button className='p-2 bg-[#80B500] text-white' >GET A QUATE</button>
   </div>
  </section>
  )
}



export default Navbar
