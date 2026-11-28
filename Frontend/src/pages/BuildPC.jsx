import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import ComponentSelector from './ComponentSelector'

const BuildPC = () => {
  return (
    <>
      <Navbar />
      <div className='h-fit w-full bg-gray-900 text-white'>
          <div className="w-full">
            <ComponentSelector />
          </div>
      </div>
      <Footer />
    </>
  )
}

export default BuildPC