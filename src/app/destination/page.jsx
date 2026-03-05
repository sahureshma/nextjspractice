'use client'
import { useRouter } from 'next/navigation'
import React from 'react'

function page() {
  const destination=['Paris','Tokyo','NewYork']
const router=useRouter()
  return (
    <div className='flex justify-center items-center text-white  h-full flex-col gap-4'>
      <div className='font-bold text-3xl mb-5'>
        Choose Your Destination
      </div>
      <div className='flex flex-col gap-4'>
{destination.map((d,index)=>(
  <div key={index} className=' font-bold text-2xl flex items-center justify-center rounded-2xl w-[200px] h-[70px] cursor-pointer
   text-black bg-white hover:bg-blue-500 hover:text-white  transform transition-all duration-500
    hover:-translate-y-1 hover:shadow-xl' 
  onClick={()=>router.push(`/destination/${d}`)}>
{d}
  </div>
))}
      </div>
    </div>
  )
}

export default page