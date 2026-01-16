import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
const Wishlist = () => {
    const dispatch=useDispatch()

    const wishlistData=useSelector((state)=>state.Wishlistslice.reducer.wishlistArray)
    console.log(wishlistData)
  return (
    <div>
    <h1 className='text-center text-3xl font-bold text-blue-500'>My Wishlist</h1>
    {
        wishlistData?.length>0 ? <div className='grid grid-cols-3'>
            {
                wishlistData?.map((eachwishlist)=>(
                     <div className="border rounded-2xl p-2">
             <img
               src="{eachwishlist.thumbnail}"
               alt=""
             />
             <h1 className=' text-center text-2xl mb-4'>{eachwishlist.title}</h1>
             
        
                 <div className='flex justify-between'>
                <button className='bg-red-600 p-2 rounded-xl border text-white'>Remove</button>
                <button onClick={()=>dispatch(addtocart(eachwishlist))} className='bg-green-600 p-2 rounded-xl border text-white'>Add to cart</button>
             </div>
     
             </div> 
                ))
            }
            }
        </div>
             </div>
   
    
  )
}

export default Wishlist