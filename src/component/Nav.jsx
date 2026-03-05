'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'

function Nav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Destination", path: "/destination" },
    { name: "Contact", path: "/contact" },
  ]

  return (
    <nav className='w-full h-[80px] bg-white flex justify-between items-center px-6 fixed top-0 z-50 shadow-md'>


      <div className='text-black font-bold text-2xl'>
        🌍 Travel Guide
      </div>


      <ul className='hidden md:flex gap-8 font-bold'>
        {navLinks.map((link) => (
          <li key={link.path}>
            <Link
              href={link.path}
              className={`hover:text-blue-500 transition ${
                pathname === link.path ? "text-blue-500" : ""
              }`}
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>

   
      <div className='md:hidden'>
        {open ? (
          <X size={28} onClick={() => setOpen(false)} className='cursor-pointer' />
        ) : (
          <Menu size={28} onClick={() => setOpen(true)} className='cursor-pointer' />
        )}
      </div>

   
      {open && (
        <div className='absolute top-[80px] left-0 w-full bg-white shadow-md md:hidden'>
          <ul className='flex flex-col items-center gap-6 py-6 font-bold'>
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  href={link.path}
                  onClick={() => setOpen(false)}
                  className={`hover:text-blue-500 transition ${
                    pathname === link.path ? "text-blue-500" : ""
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}

export default Nav