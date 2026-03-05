'use client'
import Link from 'next/link'
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-blue-400 to-purple-400 text-white pt-14 pb-6 px-6">

      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">

        
        <div>
          <h2 className="text-2xl font-bold mb-4">🌍Travel Guide </h2>
          <p className="text-blue-100 text-sm leading-relaxed">
            Discover breathtaking destinations and unforgettable travel experiences 
            crafted just for you. Your adventure begins here.
          </p>
        </div>

    
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-blue-100">
            <li><Link href="/" className="hover:text-yellow-300 transition">Home</Link></li>
            <li><Link href="/destination/Paris" className="hover:text-yellow-300 transition">Destinations</Link></li>
            <li><Link href="/contact" className="hover:text-yellow-300 transition">Contact</Link></li>
          
          </ul>
        </div>

     
        <div>
          <h3 className="text-lg font-semibold mb-4">Popular Places</h3>
          <ul className="space-y-2 text-blue-100">
            <li><Link href="/destination/Paris" className="hover:text-yellow-300 transition">Paris</Link></li>
            <li><Link href="/destination/Tokyo" className="hover:text-yellow-300 transition">Tokyo</Link></li>
            <li><Link href="/destination/NewYork" className="hover:text-yellow-300 transition">Newyork</Link></li>
        
          </ul>
        </div>

   
        <div>
          <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
          <div className="flex gap-4">

            <a href="https://www.facebook.com/" className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-yellow-400 hover:text-black transition duration-300">
              <FaFacebookF />
            </a>

            <a href="https://www.instagram.com/" className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-yellow-400 hover:text-black transition duration-300">
              <FaInstagram />
            </a>

            <a href="https://x.com/?lang=en-in" className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-yellow-400 hover:text-black transition duration-300">
              <FaTwitter />
            </a>

            <a href="https://www.linkedin.com/" className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-yellow-400 hover:text-black transition duration-300">
              <FaLinkedinIn />
            </a>

          </div>
        </div>

      </div>

   
      <div className="border-t border-white/20 mt-10 pt-6 text-center text-blue-100 text-sm">
        © {new Date().getFullYear()} TravelWorld. All Rights Reserved.
      </div>

    </footer>
  )
}