import React from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from './Navbar'
import FeaturedProducts from './FeaturedProducts'
import Footer from './Footer'


const Home = () => {

  const navigate = useNavigate()
  function handleClick() {
    navigate("/products")
  }

  return (
    <>
      <Navbar />
      <div className='h-fit w-full bg-gray-900 p-2'>
        <div className=''>
          <p className='text-sm bg-white w-fit px-2 py-1 rounded-xl font-bold'>NEXT-GEN PC COMPONENTS</p>
        </div>

        <div>
          <p className='text-6xl text-white w-fit py-2'>BUILD YOUR DREAM RIG</p>
        </div>

        <div>
          <p className='text-4xl text-[#16B8A6] w-fit py-2'>POWER. PERFORMANCE. PRECISION</p>
        </div>

        <div>
          <p className='text-white py-2'>Everything you need to build your ultimate PC. Discover powerful components for gaming, productivity, and creativity.</p>
        </div>

        <div className='flex justify-start items-center gap-2 py-4'>
          <button className='px-5 py-2 rounded-xl text-black font-semibold bg-[#16B8A6] cursor-pointer active:scale-95' onClick={handleClick}>Explore Products&nbsp;<i class="ri-arrow-right-long-line"></i></button>
          <p className='text-white'>Build Your PC</p>
        </div>

        <div className='flex justify-center items-center'>
          <img className='h-120 w-[40&]' src='https://skytechai.s3.us-west-002.backblazeb2.com/has6u9lwxbn25qwrgf0ga6fa8l63_king95RGBrammainupdate.webp' />
        </div>
      </div>

      <FeaturedProducts />
      <Footer />
    </>

  )
}

export default Home