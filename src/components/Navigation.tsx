'use client'

import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-xl font-bold text-gray-900">
            Global Outreach International
          </Link>
          
          <div className="hidden md:flex space-x-8">
            <Link href="/about" className="text-gray-600 hover:text-gray-900">
              About Us
            </Link>
            <Link href="/missionaries" className="text-gray-600 hover:text-gray-900">
              Missionaries
            </Link>
            <Link href="/projects" className="text-gray-600 hover:text-gray-900">
              Projects
            </Link>
            <Link href="/give" className="text-gray-600 hover:text-gray-900">
              Give
            </Link>
            <Link href="/go" className="text-gray-600 hover:text-gray-900">
              Go
            </Link>
            <Link href="/contact" className="text-gray-600 hover:text-gray-900">
              Contact
            </Link>
          </div>
          
          <div className="hidden md:flex">
            <Link 
              href="/admin" 
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              Admin
            </Link>
          </div>
          
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-2">
            <Link href="/about" className="block py-2 text-gray-600 hover:text-gray-900">
              About Us
            </Link>
            <Link href="/missionaries" className="block py-2 text-gray-600 hover:text-gray-900">
              Missionaries
            </Link>
            <Link href="/projects" className="block py-2 text-gray-600 hover:text-gray-900">
              Projects
            </Link>
            <Link href="/give" className="block py-2 text-gray-600 hover:text-gray-900">
              Give
            </Link>
            <Link href="/go" className="block py-2 text-gray-600 hover:text-gray-900">
              Go
            </Link>
            <Link href="/contact" className="block py-2 text-gray-600 hover:text-gray-900">
              Contact
            </Link>
            <Link 
              href="/admin" 
              className="block py-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 mt-4"
            >
              Admin
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
