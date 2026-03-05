'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import heroImg from '@/assest/new.jpg'

export default function HomePage() {

  const [show, setShow] = useState(false)

useEffect(() => {
  const timer = setTimeout(() => {
    setShow(true)
  }, 100)
  return () => clearTimeout(timer)
}, [])

  return (
    <div className="w-full overflow-x-hidden">

      <section className="relative min-h-screen flex items-center justify-center text-center text-white overflow-hidden">

      
        <Image
          src={heroImg}
          alt="Travel"
          fill
          priority
          className="object-cover scale-110 animate-slowZoom"
        />

    
        <div className="absolute inset-0 bg-black/60"></div>

   
        <div className={`relative z-10 px-4 transition-all duration-1000 ${
          show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <h1 className="text-4xl sm:text-6xl font-extrabold mb-6 leading-tight">
            Discover The World With Us
          </h1>

          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-gray-200 mb-8">
            Explore breathtaking destinations, unforgettable adventures, 
            and travel experiences crafted just for you.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/destination/Paris">
              <button className="px-8 py-3 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold hover:scale-110 transition-all duration-300 shadow-xl cursor-pointer">
                Explore Destinations
              </button>
            </Link>

            <Link href="/contact">
              <button className="cursor-pointer px-8 py-3 rounded-full border-2 border-white text-white font-semibold hover:bg-white hover:text-black transition-all duration-300">
                Contact Us
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* 🌟 FEATURES SECTION */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-600 text-white px-4">
        <div className="max-w-6xl mx-auto text-center">

          <h2 className="text-3xl sm:text-4xl font-bold mb-12">
            Why Travel With Us?
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">

            <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg hover:scale-105 hover:-translate-y-2 transition duration-300">
              <h3 className="text-xl font-semibold mb-4">🌎 Top Destinations</h3>
              <p className="text-gray-200">
                Handpicked beautiful locations around the globe.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg hover:scale-105 hover:-translate-y-2 transition duration-300">
              <h3 className="text-xl font-semibold mb-4">💰 Affordable Packages</h3>
              <p className="text-gray-200">
                Budget-friendly travel plans without compromise.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg hover:scale-105 hover:-translate-y-2 transition duration-300">
              <h3 className="text-xl font-semibold mb-4">⭐ 24/7 Support</h3>
              <p className="text-gray-200">
                Always here to assist you anytime, anywhere.
              </p>
            </div>

          </div>
        </div>
      </section>


      <section className="py-20 bg-black text-white text-center px-4">
        <h2 className="text-3xl sm:text-4xl font-bold mb-6">
          Ready For Your Next Adventure?
        </h2>

        <p className="text-gray-400 mb-8 max-w-xl mx-auto">
          Start planning today and make memories that last forever.
        </p>

        <Link href="/destination/Tokyo">
          <button className="px-10 py-4 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 text-black font-bold hover:scale-110 transition-all duration-300 shadow-xl cursor-pointer">
            Get Started 
          </button>
        </Link>
      </section>

    </div>
  )
}