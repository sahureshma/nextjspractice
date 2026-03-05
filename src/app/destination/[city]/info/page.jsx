'use client'
import { useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'

function Page() {
  const { city } = useParams()
  const [show, setShow] = useState(false)

  useEffect(() => {
    setTimeout(() => {
      setShow(true)
    }, 300)
  }, [])

  const descriptions = {
    Paris: "Paris is famous for its romantic atmosphere, stunning architecture, and the iconic Eiffel Tower. The city offers beautiful cafes, art museums, and unforgettable experiences.",
    Tokyo: "Tokyo is a perfect blend of modern innovation and traditional culture. From neon-lit skyscrapers to peaceful temples, Tokyo offers a unique and vibrant lifestyle.",
    NewYork: "New York is known as the city that never sleeps. With Times Square, Central Park, and towering skyscrapers, it is full of energy and endless opportunities."
  }

  const text =
    descriptions[city] ||
    `${city} is a wonderful destination filled with culture, beauty, and unforgettable memories.`

  return (
    <div className=" w-full min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-500 px-4 sm:px-6 md:px-10 py-10">

      <div className={"bg-white/20 backdrop-blur-lg rounded-3xl shadow-2xl p-6 sm:p-8 md:p-10 max-w-sm sm:max-w-xl md:max-w-2xl  w-full text-white"}>

        <p
          className={`text-sm sm:text-base md:text-lg leading-relaxed 
          transform transition-all duration-1500 
          ease-[cubic-bezier(0.22,1,0.36,1)] ${
            show
              ? "opacity-100 translate-y-0 blur-0"
              : "opacity-0 translate-y-3 blur-sm"
          }`}
        >
          {text}
        </p>

      </div>
    </div>
  )
}

export default Page