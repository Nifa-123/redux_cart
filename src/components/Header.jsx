import React from 'react'
import { FaCartShopping } from "react-icons/fa6";
import { FiShoppingBag } from "react-icons/fi";
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { searchProduct } from '../redux/Slices/ProductSlice';

const Header = () => {
    const dispatch=useDispatch()
  return (
    <div className='bg-blue-400 p-3 flex justify-between'>
<h1 className='flex items-center gap-2 text-white font-bold text-3xl'>Daily Cart<FaCartShopping /></h1>
<div className='flex items-center gap-4'>
  <input onChange={(e)=>dispatch(searchProduct(e.target.value))} type='text' placeholder='search products here' className='p-1 rounded-2xl border bg-white text-black'/> 
  <Link to={'/wishlist'} className='flex items-center text-white gap-1'>Wishlist<FaCartShopping className='text-red-500'/></Link>
  <Link to={'/cart'} className='flex items-center text-white gap-1' >Cart<FiShoppingBag className='text-green-600'/></Link> 
</div>
    </div>
  )
}

export default Header