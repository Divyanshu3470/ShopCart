import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import Hero from '../assets/Hero.jpg'
import Navbar from '../components/Navbar'
import { Link } from 'react-router-dom'

function Home() {
    const { products } = useContext(ShopContext)
    return (
        <div className='flex justify-center bg-yellow-50 h-[100vh]'>
            <div className="w-[90vw] flex mt-10">
                <div className="shadow-2xl w-[50vw] h-[30rem] bg-white flex flex-col justify-center items-center gap-2">
                    <p className='text-7xl font-bold'>YOUR CART.</p>
                    <p className='text-7xl font-bold'>YOUR STYLE.</p>
                    <p className='text-2xl pt-4'>Effortless shopping, delivered to <br /> your door.</p>
                    <Link className='py-3 px-5 mt-4 w-[12rem] font-semibold text-lg flex justify-center items-center bg-blue-600 rounded-3xl text-white font-semibold' to='/Shop'>START SHOPPING</Link>
                </div>
                <div className="shadow-2xl w-[50vw] h-[30rem]">
                    <img className='h-[30rem]' src={Hero} alt="" />
                </div>
            </div>
        </div>
    )
}

export default Home
