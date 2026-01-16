import React from "react";
import { BiStar } from "react-icons/bi";
import { FaCartPlus } from "react-icons/fa6";
import { PiShoppingBagOpenDuotone } from "react-icons/pi";
import { useParams } from "react-router-dom";
import { addtowishlist } from "../redux/Slices/WishlistSlice";
import { addtocart } from "../redux/Slices/CartSlice";

const SingleProduct = () => {
    const id =useParams()
    console.log(id)
  return (
    
    <div className="flex m-3 gap-4 font-bold">
      <div className="border rounded-2xl p-2">
        <img
          src="https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp"
          alt=""
        />
        <div className="flex justify-between">
          <button onClick={()=>dispatch(addtowishlist(product))} className="bg-red-600 text-white rounded p-1 flex items-center gap-1">
            Add to wishlist
            <PiShoppingBagOpenDuotone />
          </button>
          <button onClick={()=>dispatch(addtocart(product))} className="bg-green-600 text-white rounded p-1 flex items-center gap-1">
            Add to cart
            <FaCartPlus />
          </button>
          
        </div>
        

        </div>
         <div className="border rounded-2xl p-2 flex flex-col gap-8 font-bold">
          <h1 className="text-xl">PID : 1</h1>
          <h1 className="text-3xl">Essence Mascara Lash Princess</h1>
          <h1 className="text-xl text-red-300">9.99</h1>
          <h1 className="text-xl">Brand:Essence</h1>
          <h1 className="text-xl">Category:beauty</h1>
          <p>
            The Essence Mascara Lash Princess is a popular mascara known for its
            volumizing and lengthening effects.Achieve dramatic lashes with this
            long-lasting and cruelty-free formula.
          </p>
          
          <h1>Client Reviews </h1>
          {
            product?.reviews?.map((eachReview)=>( <div className="border rounded-2xl p-2">
          <h1> {eachReview.reviewername}:{eachReview.commend}</h1>
          <h1 >{review.rating}rating:3 <BiStar className="text-amber-300"/></h1>
          </div>))
          }
         
      </div>
     
    </div>
  );
};

export default SingleProduct;
