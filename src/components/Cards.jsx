import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'

function Cards({ id, name, description, image, price }) {
    return (
        <div className=" p-2 shadow-xl mt-6">
            <Link to={`/product/${id}`} className='text-gray-700 cursor-pointer'>
                <div className="overflow-hidden">
                    <img className='hover:scale-110 transition ease-in-outt' src={image} alt="" />
                </div>
                <p className='pt-3 pb-1 text-[17px] font-semibold'>{name}</p>
                {/* <p>{description}</p> */}
                <div className="flex justify-end">
                    <p className='text-sm font-medium bg-blue-500 px-4 py-2 w-20 rounded-full text-center text-white'>${price}</p>
                </div>
            </Link>
        </div>
    )
}

export default Cards
