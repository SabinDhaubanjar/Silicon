import React from 'react'

const Footer = () => {
  return (
    <div className='h-fit w-full bg-[#111827] border border-gray-800 text-gray-400 py-2 px-2'>

      <div className='py-2'>
        <p>Your destination for premium PC components. Build your dream setup with the right hardware, performance, and reliability.</p>
      </div>

      <div className='flex gap-2 text-2xl py-2' >
        <i class="ri-facebook-circle-fill"></i>
        <i class="ri-instagram-fill"></i>
        <i class="ri-youtube-fill"></i>
        <i class="ri-linkedin-fill"></i>
      </div>

      <div className='py-2'>
        <p className='text-white text-xl font-semibold'>Quick Links</p>

        <div className='flex justify-between'>
          <div className='flex-1'>
            <p>Home</p>
            <p>Products</p>
            <p>Categories</p>
            <p>Deals</p>
          </div>

          <div className='flex-1'>
            <p>About Us</p>
            <p>Contact Us</p>
            <p>FAQs</p>
            <p>Special Offers</p>
          </div>
        </div>
      </div>

        <div className='py-2'>
          <p className='text-white text-xl font-semibold'>Customer Support</p>
          <p><i class="ri-mail-fill"></i>&nbsp;support@siliconstation.com</p>
          <p><i class="ri-phone-fill"></i>&nbsp;98XXXXXXXX</p>
          <p><i class="ri-map-pin-2-fill"></i>&nbsp;Kathmandu, Nepal</p>
        </div>
      
        <div className='flex flex-col justify-center items-center gap-2'>
          <p>2026 Silicon Station. All Rights Reserved.</p>
          <p>Privacy Policy · Terms & Conditions · Return Policy</p>
        </div>
    </div>
  )
}

export default Footer