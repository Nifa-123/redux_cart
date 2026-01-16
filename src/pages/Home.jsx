import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { getAllProducts } from '../redux/Slices/ProductSlice'

const Home = () => {
    const dispatch =useDispatch()
    useEffect(()=>{
        dispatch(getAllProducts())
    })
    const {allProducts,error}=useSelector((state)=>state.productReducer)
  return (
    <div>
       {
        allProducts?.length>0 ? <div >
            {
                allProducts?. map((eachProducts)=>(
                     <div className='border rounded-2xl p-3 text-center'>
      <img src="https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp" alt="" />
      <h1 className='text-2xl mb-4'>Essence Mascara Lash Princess</h1>
      <Link to={`/${eachProducts.id}/singleproduct`} className='bg-blue-600 p-1 text-white rounded-2xl'>View More</Link>
      </div>
                ))
            }
        </div> :<h1>no products found</h1>
       }
    </div>
  )
}

export default Home