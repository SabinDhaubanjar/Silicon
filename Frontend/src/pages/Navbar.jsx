import React from 'react'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {

  const navigate = useNavigate();

  function handleClick(item) {
    switch (item) {
      case 'Home':
        navigate("/home");
        break;

      case 'Products':
        navigate("/products");
        break;

      case 'Categories':
        navigate("/categories");
        break;

      case 'Build a PC':
        navigate("/build");
        break;

      case 'Deals':
        console.log('Deals clicked');
        break;

      default:
        break;
    }
  }

  function authenticationHandler(){
    navigate("/login")
  }

  return (
    <div className='h-fit w-full bg-black text-white'>
      <div className='flex justify-between items-center bg-gray-900 px-5 py-2'>
        <div className='flex items-center gap-4'>
          <img className='h-10 w-10 rounded-full' src="https://images.openai.com/static-rsc-4/0AyRYDw1NFUjSO7CJjOJnqhp_DZrEqPaOc3UJdzntV7gBZU7yx9d-ugwFVlqw_QSnS_XwhKof00sPRhC9Xus8l4RGb2IIGmGH1e0R8ybgRgWK8rTQdEufkcqlKOTpuKMqpJf-EFKZO3x-SFCQY8LrKTzd-N7s9D4rWZcmOtuJSD0Mdz3-su0gYJszl03jkKC?purpose=fullsize" />
          <p>
            Silicon<br />Station
          </p>
        </div>

        <div className='flex gap-4 cursor-pointer text-xl'>
          <i class="ri-user-line" onClick={authenticationHandler}></i>
          <i class="ri-shopping-cart-line"></i>
          <i class="ri-menu-2-line"></i>
        </div>
      </div>

      <div className='flex flex-col items-center bg-gray-900'>
        <input className='bg-gray-800 px-4 py-3 rounded-xl w-[95%] border-none focus:outline-none' type="text" placeholder='Search CPUs, GPUs, RAM, SSDs...' />
      </div>

      <div className='flex justify-between items-center bg-gray-900 px-5 py-5'>
        {['Home', 'Products', 'Categories', 'Build a PC', 'Deals'].map((item) => (
          <div
            key={item}
            onClick={() => handleClick(item)}
            className="relative cursor-pointer after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#16B8A6] after:transition-all after:duration-300 hover:after:w-full"
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Navbar