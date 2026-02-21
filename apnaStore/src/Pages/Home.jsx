import React from "react";
import Header from "../Components/Header.jsx";
import BannerSlide from "./BannerSlide.jsx";
import { products } from "../ItemSerives/itemsData.js";
import { Link } from "react-router-dom";
import { Cardone } from "../Components/Card";
import { useEffect } from "react";

function Home() {
 useEffect(() =>{
      window.scrollTo(0,0)
     },[]);

  const categories = [
    { id: 1, name: "Ladies Fashion", icon: "/ladiesfashion.png" },
    { id: 2, name: "Mens Fashion", icon: "/mensfashion.png" },
    { id: 3, name: "Electronic", icon: "/electronics.png" },
    { id: 4, name: "Toys", icon: "/toys.png" },
    { id: 5, name: "Mobiles", icon: "/mobiles.png" },
    { id: 6, name: "Beauty", icon: "/beauty.png" },
  ];
  return (
    <div>
      <Header />
      {/*Hero Banner section */}
      <BannerSlide />
      {/* category section */}
      <section className="max-w-7xl mx-auto px-4 py-6 bg-white  mt-10 ">
        {/* category grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-10 text-center">
          {categories.map((categories) => (
            <div
              key={categories.id}
              className="flex flex-col items-center gap-2 cursor-pointer hover:scale-105 transition"
            >
              <div className="w-30 h-20  pt-5 pb-15 bg-linear-to-r from-gray-300 to-purple-500 rounded-ee-3xl flex items-center justify-center">
                <img
                  src={categories.icon}
                  alt={categories.name}
                  className="w-50 h-50  object-contain"
                />
              </div>
              <p className="text-sm font-medium">{categories.name}</p>
            </div>
          ))}
        </div>
        
      </section>
      
      {/* 🔥 PRODUCTS SECTION START */}

<section className="max-w-7xl mx-auto px-4 py-10">

  {/* TOYS */}
  <h2 className="text-2xl font-bold mb-4">Toys</h2>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
    {products
      .filter(item => item.category === "babytoys")
      .slice(0, 4)
      .map(item => (
        <Cardone
          key={item.id}
          title={item.title}
          price={`₹${item.price}`}
          image={item.image}
          button="Buy Now"
        />
      ))}
  </div>

  {/* ELECTRONICS */}
  <h2 className="text-2xl font-bold mt-10 mb-4">Mobiles</h2>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
    {products
      .filter(item => item.category === "Iphone")
      .slice(0, 4)
      .map(item => (
        <Cardone
          key={item.id}
          title={item.title}
          price={`₹${item.price}`}
          image={item.image}
          button="Buy Now"
          
        />
        
      ))}
  </div>

  {/* FASHION */}
  <h2 className="text-2xl font-bold mt-10 mb-4">Fashion</h2>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 text-center">
    {products
      .filter(item => item.category === "babyfashion")
      .slice(0, 4)
      .map(item => (
        <Cardone
          key={item.id}
          title={item.title}
          price={`₹${item.price}`}
          image={item.image}
          button="Buy Now"
        />
      ))}
      <span ><Link to="/shoping" className=" text-xl text-indigo-500 bg-gray-200 border-amber-400 border-2 rounded-xl px-2 py-1">View More </Link></span>
  </div>
  

</section>

{/* 🔥 PRODUCTS SECTION END */}
    </div>
  );
}

export default Home;
