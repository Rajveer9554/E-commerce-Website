import React from "react";
import Header from "../Components/Header";
import { products } from "../ItemSerives/itemsData";
import { Cardone } from "../Components/Card";
import BannerSlide from "./BannerSlide";
import { useEffect } from "react";

function Shoping() {
   useEffect(() =>{
        window.scrollTo(0,0)
       },[])
  return (
    <div>
      <Header />

      <section className="max-w-7xl mx-auto mt-10 ">
        <h1 className="text-2xl font-bold text-shadow-orange-800 bg-linear-to-r from-amber-500 to-purple-600 rounded-xl px-5 mt-5 py-5">
          Shoping is on the ways
        </h1>

        {/* Shoping content */}
        <div className=" grid grid-cols-1 md:grid-cols-4 gap-10 sm:grid-cols-2 mt-5 text-center">
          {products.filter(item=>item.category === "babyfashion").slice(0,10).map(item=>(
            
            <Cardone 
            key={item.id}
            title={item.title}
            price={item.price}
            button={item.button}
            image={item.image}
            />
          ))

          }
        </div>
        {/* baby toys */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 ">
          {products.filter(item=>item.category==="babytoys").slice(0,5).map(item=>(
            <Cardone key={item.id}
            title={item.title}
            price={item.price}
            image={item.image}
            button={item.button}
            />
          )

          )}

        </div>
        <BannerSlide />
      </section>
    </div>
  );
}

export default Shoping;
