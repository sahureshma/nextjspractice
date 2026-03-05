'use client'
import { useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import parisImg from "@/assest/paris.jpg"
import tokyoImg from "@/assest/tokyo.jpg"
import nyImg from "@/assest/newyork.jpg"

function Page() {
  const router = useRouter()
  const { city } = useParams()
  const [show, setShow] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(true)
    }, 400)
    return () => clearTimeout(timer)
  }, [])

  const cityData = {
    Paris: {
      img: parisImg,
      desc: "Paris is famous for its romantic atmosphere, stunning architecture, and the iconic Eiffel Tower."
    },
    Tokyo: {
      img: tokyoImg,
      desc: "Tokyo blends futuristic innovation with rich traditions and peaceful temples."
    },
    NewYork: {
      img: nyImg,
      desc: "New York is the city that never sleeps, filled with lights, energy, and endless opportunities."
    }
  }

  const data = cityData[city]

  if (!data) return null

  return (
    <div className="relative min-h-screen w-full overflow-hidden">

  
      <Image
        src={data.img}
        alt={city}
        fill
        priority
        className="object-cover"
      />

      
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>


      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-4">

        <h1 className={`text-3xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 transition-all duration-1000 ${
          show ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-6"
        }`}>
          Welcome to {city}
        </h1>

        <p className={`max-w-2xl text-sm sm:text-lg md:text-xl text-gray-200 leading-relaxed transition-all duration-1500 ${
          show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}>
          {data.desc}
        </p>

       <button
  onClick={() => router.push(`/destination/${city}/info`)}
  className="mt-8 px-8 py-3 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold shadow-xl hover:scale-110 transition-all duration-300 cursor-pointer"
>
  Explore Now ✈️
</button>

      </div>

    </div>
  )
}

export default Page