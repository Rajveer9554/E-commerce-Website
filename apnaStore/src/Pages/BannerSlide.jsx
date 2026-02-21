import React from 'react';
import { useState,useEffect } from 'react';




function BannerSlide() {
 const banners =[
    {
        id: 1,
        title:"Realme 10Pro 5G",
        price:"From 11,900",
        bg:"from-cyan-600 to-blue-500",
        image:"/realme10pro.png",
        para:"Pre-Order now & Get additional 5% off"
 
    },
    {
        id:2,
        title:"Apple 17Pro",
        price:"from 250000",
        bg:"from-purple-600 to-blue-400",
        image:"/apple17pro.png",
         para:"Pre-Order now & Get additional 5% off"
    },
    {
      id:3,
      title:"Apple 16Pro",
      price:"From 100050",
      bg:"from-green-600 to-gray-400",
      image:"/apple16pro.png",
       para:"Pre-Order now & Get additional 5% off"
    },
    {
        id:4,
        title:"Vivo 14 5G",
        price:"From 25000",
        bg:"from-purple-600 to-blue-400",
        image:"/vivo14.png",
        para:"Pre-Order now & Get additional 5% off"
    },

 ];
 const [current,setCurrent]= useState(0);

 //Ato slide every 3 sec
 useEffect(()=>{
    const interval =setInterval(()=>{
        setCurrent((prev)=>(prev+1) % banners.length);
    },4000);
    return ()=>clearInterval(interval);
} ,[]);
    
    
 return (
    
    <div className='max-w-7xl mt-6 px-3 mx-auto overflow-hidden '>
        {/* side wraper */}
        <div
        className='flex transition-transform duration-700 ease-in-out '
        style={{transform:`translateX(-${current*100}%)`}}

        >
            {/* each banner */}
            {banners.map((banners)=>
            (
                <div
                className={`flex flex-col md:flex-row  items-center justify-between min-w-full p-5 md:p-8  bg-linear-to-r ${banners.bg} rounded-xl gap-6 text-white `}
                key={banners.id}
                >
                    <div className='text-center md:text-left'>
                    <h1 className='mt-2 text-sm md:text-base'>
                        {banners.title}
                    </h1>
                    <p className='mt-2 text-lg font-semibold'>
                        {banners.price}
                    </p>
                    <p className='mt-2 text-sm md:text-base opacity-90 '>
                     {banners.para}
                    </p>
                    <button className=' bg-blue-600 rounded-full px-2 py-1 mt-4 text-white hover:scale-105 transition'>
                        Shop Now
                    </button>
                    </div>
                    <div className='w-full md:w-1/3  felx justify-center '
                    
                    >
                         <img
        src={banners.image}
        alt={banners.title}
        className="h-40 md:h-56  object-contain  md:rotate-12"
      />
                        </div>



                </div>
            )
            )}
        </div>
        {/* dots */}
        <div className='flex justify-center mt-4 gap-2'>
            {banners.map((_, index)=>(
                <button
                    key={index}
                    onClick={()=>setCurrent(index)}
                    className={`w-3 h-3 rounded-full ${
                        current===index? "bg-blue-500":"bg-gray-400"}
                    }`}>
                </button>
            ))}
        </div>

      
    </div>
  )
}

export default BannerSlide
