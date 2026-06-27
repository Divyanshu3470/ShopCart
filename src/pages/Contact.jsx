import React from 'react'

const Contact = () => {
  return (
    <div>
      <div className="my-10 flex flex-col justify-center md:flex-row gap-10 mb-28">
        <img className='w-full md:max-w-[480px]' src="https://images.unsplash.com/photo-1740560051533-3acef26ace95?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
        <div className="flex flex-col justify-center items-start gap-6">
          <p className="font-semibold text-xl text-gray-600">Our Store</p>
          <p className="text-gray-500">Noida</p>
          <p className="text-gray-500">+91 8954187949<br />info@prodesk.com</p>
          <p className="font-semibold text-xl text-gray-600">Careers at Prodesk</p>
          <p className="text-gray-500">Learn here Earn Anywhere</p>
          <button className='border border-black px-8 py-4 hover:text-white hover:bg-black transition-all duration-500'>Explore Jobs</button>
        </div>
      </div>
    </div>
  )
}

export default Contact