import React from 'react';
import Apnastorelogo from "../assets/Apnastorelogo.png";



function Footer() {

    
      

     

  
  return (
   
        <footer className='w-full bg-blue-500 mt-10'>
            <div className='max-w-7xl  mx-auto  px-5 py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8 '>
             {/* Brand logo */}
             <div>
                <img src={Apnastorelogo}  alt="ApnaStore Logo"
                  className="  h-11 w-auto object-contain bg-transparent rounded-ee-full px-2 bg-linear-to-r from-purple-900 to-gray-400 shadow-purple-400 shadow-lg"/>
                <h1 className='text-3xl font-bold mb -3'>ApanStore</h1>
                <p className=' text-sm text-grey-200'> India’s trusted online shopping platform.</p>
             </div>
             {/* contact */}
             <div>
                <h3 className='text-lg font-semibold mb-3'>
                    
                    Contact
                </h3>
                <p className='text-sm'>
                    📞 +91 9554120959
                </p>
                <p className="text-sm">✉️ rajveer786067@gmail.com</p>
        </div>
             {/* Bottom bar */}
      <div className="bg-blue-700 text-center py-3 text-xs sm:text-sm">
        © {new Date().getFullYear()} ApnaStore. All rights reserved.
      </div>

            </div>

        </footer>
      
    
  )
}

export default Footer
