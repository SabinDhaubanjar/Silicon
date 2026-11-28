import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'

const Products = () => {
  return (
    <>
      <Navbar />
      <div className='h-fit w-full bg-gray-900 text-white px-5 py-2'>
        <div className='py-2'>
          <p>All Products</p>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 justify-items-center'>
          <div className='h-fit w-fit p-2 flex flex-col gap-4 border border-solid border-gray-700 text-white rounded bg-gray-800'>
            <img className=' h-80 w-80 object-cover rounded' src='https://mudita.com.np/media/catalog/product/cache/5f4a658faeee583187031a67361d4d52/g/i/gigabyte-5070-ti-11.webp' />
            <p className='font-bold'>Geforce RTX 5070ti</p>
            <p className='text-2xl font-semibold'>Rs. 1,80,000</p>
            <button className='bg-[#16B8A6] text-white px-5 py-2 rounded text-sm active:scale-95 cursor-pointer'>Add to Card</button>
          </div>

          <div className='h-fit w-fit p-2 flex flex-col gap-4 border border-solid border-gray-700 text-white rounded bg-gray-800'>
            <img className=' h-80 w-80 object-cover rounded' src='https://www.caseking.de/on/demandware.static/-/Sites-master-catalog-caseking/default/dw98339092/images/data/product/HPAM/HPAM-293/HPAM-293_3edc4458f25da1722d7d265122cc4dca4aa9434e.jpg' />
            <p className='font-bold'>AMD RYZEN 7 9800X3D</p>
            <p className='text-2xl font-semibold'>Rs. 95,000</p>
            <button className='bg-[#16B8A6] text-white px-5 py-2 rounded text-sm active:scale-95 cursor-pointer'>Add to Card</button>
          </div>

          <div className='h-fit w-fit p-2 flex flex-col gap-4 border border-solid border-gray-700 text-white rounded bg-gray-800'>
            <img className=' h-80 w-80 object-cover rounded' src='https://mudita.com.np/media/catalog/product/cache/5f4a658faeee583187031a67361d4d52/g/i/gigabyte-5070-ti-11.webp' />
            <p className='font-bold'>Geforce RTX 5070ti</p>
            <p className='text-2xl font-semibold'>Rs. 1,80,000</p>
            <button className='bg-[#16B8A6] text-white px-5 py-2 rounded text-sm active:scale-95 cursor-pointer'>Add to Card</button>
          </div>

          <div className='h-fit w-fit p-2 flex flex-col gap-4 border border-solid border-gray-700 text-white rounded bg-gray-800'>
            <img className=' h-80 w-80 object-cover rounded' src='https://mudita.com.np/media/catalog/product/cache/5f4a658faeee583187031a67361d4d52/g/i/gigabyte-5070-ti-11.webp' />
            <p className='font-bold'>Geforce RTX 5070ti</p>
            <p className='text-2xl font-semibold'>Rs. 1,80,000</p>
            <button className='bg-[#16B8A6] text-white px-5 py-2 rounded text-sm active:scale-95 cursor-pointer'>Add to Card</button>
          </div>

          <div className='h-fit w-fit p-2 flex flex-col gap-4 border border-solid border-gray-700 text-white rounded bg-gray-800'>
            <img className=' h-80 w-80 object-cover rounded' src='https://www.caseking.de/on/demandware.static/-/Sites-master-catalog-caseking/default/dw98339092/images/data/product/HPAM/HPAM-293/HPAM-293_3edc4458f25da1722d7d265122cc4dca4aa9434e.jpg' />
            <p className='font-bold'>AMD RYZEN 7 9800X3D</p>
            <p className='text-2xl font-semibold'>Rs. 95,000</p>
            <button className='bg-[#16B8A6] text-white px-5 py-2 rounded text-sm active:scale-95 cursor-pointer'>Add to Card</button>
          </div>

          <div className='h-fit w-fit p-2 flex flex-col gap-4 border border-solid border-gray-700 text-white rounded bg-gray-800'>
            <img className=' h-80 w-80 object-cover rounded' src='https://mudita.com.np/media/catalog/product/cache/5f4a658faeee583187031a67361d4d52/g/i/gigabyte-5070-ti-11.webp' />
            <p className='font-bold'>Geforce RTX 5070ti</p>
            <p className='text-2xl font-semibold'>Rs. 1,80,000</p>
            <button className='bg-[#16B8A6] text-white px-5 py-2 rounded text-sm active:scale-95 cursor-pointer'>Add to Card</button>
          </div>
        </div>
      </div>
      <Footer />
    </>

  )
}

export default Products