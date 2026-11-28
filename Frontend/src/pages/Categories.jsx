import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'

const Categories = () => {
  return (
    <>
    <Navbar/>
      <div className='h-fit w-full bg-gray-900 text-white px-5 py-2'>
        <div className='py-2'>
          <p>Categories</p>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 justify-items-center'>
          <div className='h-fit w-fit p-2 flex flex-col gap-4 border border-solid border-gray-700 text-white rounded bg-gray-800'>
            <img className=' h-80 w-80 object-cover rounded' src='https://images.openai.com/static-rsc-4/vf2u8hbl2i37RUmijPqrYH-1C8lHfnfd1VSZCQlaIgkJGiPKsjsPflJsfNKxXO9Xjnu1P9U5HcN8tTvKApcrEu9fikZq76dBEX10X7X8W0S91Xno_Hdc2PC3QN0jax_uqa53dfE-TBJeVsY-kYl-n3d7se-qGsnDmOdoga_J-FZeccbugJgPqpEFEuR8Yyo7?purpose=fullsize' />
            <p className='text-xl font-bold'>Graphics Cards</p>
            <p className='font-semibold'>GPUs and graphics hardware</p>
          </div>

          <div className='h-fit w-fit p-2 flex flex-col gap-4 border border-solid border-gray-700 text-white rounded bg-gray-800'>
            <img className=' h-80 w-80 object-cover rounded' src='https://images.openai.com/static-rsc-4/FXgLrS3ZpyRyXkO7PYGsBOWWgBOXOMfo81HpLdzCVfBGkJwZXHVcOLnLWclN9gtekUJFXJsdQcmhmzQqQAvgzWG_I_hIIaJLc7LojRdW8OhkhcOtk_N1gAddk3BkZHyFudC1a-HWypqVo2uJTn7YtRgiHAVcWhaFK1hXbQVqyUM?purpose=inline' />
            <p className='text-xl font-bold'>Processors</p>
            <p className='font-semibold'>Intel and AMD CPUs</p>
          </div>

          <div className='h-fit w-fit p-2 flex flex-col gap-4 border border-solid border-gray-700 text-white rounded bg-gray-800'>
            <img className=' h-80 w-80 object-cover rounded' src='https://images.openai.com/static-rsc-4/QZIvLpCw_W0cQ5AurSqX5YNfxdh42hdHOY4a87zxxis9235_LdvR2xta-a_inNv_9OjPClWPzkrw-u9Jx-1Mj7KrykKW_1nASO0NH1m1fRO82tgOt1m-x02qIoRZmk1vsYrXZ7T2C1c-Fpg1PWBJXMKoSk0oqe-AJyAfnZZadEQ?purpose=inline' />
            <p className='text-xl font-bold'>Motherboards</p>
            <p className='font-semibold'>Intel and AMD Motherboards</p>
          </div>

          <div className='h-fit w-fit p-2 flex flex-col gap-4 border border-solid border-gray-700 text-white rounded bg-gray-800'>
            <img className=' h-80 w-80 object-cover rounded' src='https://images.openai.com/static-rsc-4/cLYNN0NvIx9JgtB4dxlJWTVsXmD9G4XBX4SkeYU4kwtZ780VJi-vO28zAdT4udAT5UJ5OrZ4f5_fZ2Mh-cWudE7cspK9ARUOM4jeZkHEl1jPyE9_n0B9BltKO0Z9OCFiEM4em48dMhaecHkUQZv70gM3ezNnvEbqhQ4IxdGfy8I?purpose=inline' />
            <p className='text-xl font-bold'>RAM</p>
            <p className='font-semibold'>DDR4 and DDR5 RAMs</p>
          </div>

          <div className='h-fit w-fit p-2 flex flex-col gap-4 border border-solid border-gray-700 text-white rounded bg-gray-800'>
            <img className=' h-80 w-80 object-cover rounded' src='https://images.openai.com/static-rsc-4/QiPZt3kdr1lNl6G4PbZeUg_VIyAd20EBOxG2quNyb5DelTsU341_bAurVfAsiftCoUf0upx-NxL4NE2V8QT2w4I2KcYqXfy3a81SYjjBVA9LIbQhOsl6tJAFjmejWy-YATVETlATSbb5kGYysApyVta1eOvB7j0f0ybOKd3IK7E?purpose=inline' />
            <p className='text-xl font-bold'>Storages</p>
            <p className='font-semibold'>SSD, NVMe and HDD</p>
          </div>

          <div className='h-fit w-fit p-2 flex flex-col gap-4 border border-solid border-gray-700 text-white rounded bg-gray-800'>
            <img className=' h-80 w-80 object-cover rounded' src='https://images.openai.com/static-rsc-4/H9wUVvvRoF7oM2NYzD76A8JpsXyub3-wh-tgbthjU1Wy2z855hKJYUipNg2G0nQCTVGLaslP8CmKG5WICdkrDCRdIW-PU5tgs1V6AswD1PEGD7bE1AzcmotsNRpCwVxn1f5FUidXVLVJbdikf8VnuLMr-9AV21EdGNjvbN3NIRU?purpose=inline' />
            <p className='text-xl font-bold'>Power Supply</p>
            <p className='font-semibold'>Modular and Non-Modular PSUs</p>
          </div>

          <div className='h-fit w-fit p-2 flex flex-col gap-4 border border-solid border-gray-700 text-white rounded bg-gray-800'>
            <img className=' h-80 w-80 object-cover rounded' src='https://images.openai.com/static-rsc-4/5ZcdDxlmqhD0DyPepkU_mvko-qVazt3GqQ3JphxEbR80C9uu9e1StbewG7FeYWWByt4mxPHa3L7yfBBN_Gzv05BOZZDcfFLu5YZy3nY4mrxBEOHOIUIIPBqczNGcSVECyHU2i9xOcuSac6_Q60FP9eTxjL2H74xbZU5GfXlbSNQ?purpose=inline' />
            <p className='text-xl font-bold'>PC Cases</p>
            <p className='font-semibold'>Gaming and Workstation cases</p>
          </div>

          <div className='h-fit w-fit p-2 flex flex-col gap-4 border border-solid border-gray-700 text-white rounded bg-gray-800'>
            <img className=' h-80 w-80 object-cover rounded' src='https://images.openai.com/static-rsc-4/r9DHQuf5OJ49vVKQ6mA2XI6tHiioS-dD0O-wdylFqk4aaQsUmpAN9AABkbbMswgfAuOh-Fgt7b6B0xf4106QJvnr0W5M_NIKYJ9FlnxPV4m0Gq40zvkfY72jGCo9OuZm1q1sqi098o46BJ7YCpX1gWtW4YqGTOtc9lE0GUdJ0fw?purpose=inline' />
            <p className='text-xl font-bold'>Cooling</p>
            <p className='font-semibold'>Air Coolers, AIO and fans</p>
          </div>

          <div className='h-fit w-fit p-2 flex flex-col gap-4 border border-solid border-gray-700 text-white rounded bg-gray-800'>
            <img className=' h-80 w-80 object-cover rounded' src='https://images.openai.com/static-rsc-4/3Jg9WXDix663-1fV3JICwNIPouRjOZlbYiXaYEMk-k3bVO_6ngmGVC_vQmBROey8Ey4aI6ozOjhEP0zlDFsF_3PYiC66b7FEC5tg7tNOXFede5e6g8MNAkPLmbT2orj_3zzb6bsLjzqHZhoD3So5-lr09Dn0Dbxv0_QUe-HgdzM?purpose=inline' />
            <p className='text-xl font-bold'>Monitors</p>
            <p className='font-semibold'>Gaming and Professional displays</p>
          </div>

          <div className='h-fit w-fit p-2 flex flex-col gap-4 border border-solid border-gray-700 text-white rounded bg-gray-800'>
            <img className=' h-80 w-80 object-cover rounded' src='https://images.openai.com/static-rsc-4/jNhb45Bt8Iuhb8dbiik9CwxnyC7-3HqeTbYwvT3iCP1SotUohPsQrXPL_Op2KyrdJOUQytSB6nb2aZR1r5byZV9OjOoXRJbUCnkxyLZSM1fjbHalndaCm185xDGPHOn86JCyQZozEk7mvI0QAPSXNppDsJGRVaw0RXmsYtVCrIg?purpose=inline' />
            <p className='text-xl font-bold'>Accessories</p>
            <p className='font-semibold'>Keyboard, Mice and peripherals</p>
          </div>
        </div>
      </div>
      <Footer/>
    </>
  )
}

export default Categories