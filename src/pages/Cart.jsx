import React from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";
import { useSelector } from 'react-redux';

const Cart = () => {
    const cartData=useSelector((state)=>state.cartReducer.cartArray)
  return (
    <>
    <h1 className='text-center text-green-700 text-3xl font-bold my-5'>My Cart</h1>
    <div className='grid grid-cols-[8fr_4fr] gap-2 mx-10'>
        
<div className='border rounded-2xl p-2'>
    <div className="w-full">
      <Table>
        <TableHead>
          <TableRow>
            <TableHeadCell>Product name</TableHeadCell>
            <TableHeadCell>Name</TableHeadCell>
            <TableHeadCell>Image</TableHeadCell>
            <TableHeadCell>Quantity</TableHeadCell>
            <TableHeadCell>
              <span className="sr-only">Edit</span>
            </TableHeadCell>
          </TableRow>
        </TableHead>
        <TableBody className="divide-y">
        <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800"></TableRow>
            <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
              Apple MacBook Pro 17"
            </TableCell>
            <TableCell>Sliver</TableCell>
            <TableCell>Laptop</TableCell>
            <TableCell>$2999</TableCell>
            <TableCell>
              <a href="#" className="font-medium text-primary-600 hover:underline dark:text-primary-500">
                Edit
              </a>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
</div>

<div className='border rounded-2xl p-2'>
    <h1 className='text-center text-xl font-bold'>Total Amount:0</h1>
    <hr/>
    <button className='bg-green-600 p-2 rounded-xl border text-white text-center'>Checkout</button>
</div>
    </div>
    </>
  )
}

export default Cart