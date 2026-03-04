import Link from 'next/link'
import { Globe, Heart, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Organization Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Globe className="w-8 h-8 text-blue-400" />
              <div>
                <h3 className="text-xl font-bold">Global Outreach</h3>
                <p className="text-sm text-gray-400">International</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4">
              Assisting, strengthening, and equipping those who are called to serve around the world.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/missionaries" className="text-gray-300 hover:text-white transition-colors">
                  Missionaries
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-gray-300 hover:text-white transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/give" className="text-gray-300 hover:text-white transition-colors">
                  Give
                </Link>
              </li>
              <li>
                <Link href="/go" className="text-gray-300 hover:text-white transition-colors">
                  Go
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-300 hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Ministries */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Ministries</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/ministries/short-term" className="text-gray-300 hover:text-white transition-colors">
                  Short Term Opportunities
                </Link>
              </li>
              <li>
                <Link href="/ministries/long-term" className="text-gray-300 hover:text-white transition-colors">
                  Long Term and Career
                </Link>
              </li>
              <li>
                <Link href="/ministries/the-farm" className="text-gray-300 hover:text-white transition-colors">
                  Join the Farm
                </Link>
              </li>
              <li>
                <Link href="/ministries/legacy" className="text-gray-300 hover:text-white transition-colors">
                  Legacy Giving
                </Link>
              </li>
              <li>
                <Link href="/ministries/speaker" className="text-gray-300 hover:text-white transition-colors">
                  Book a Speaker
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-blue-400" />
                <span className="text-gray-300">662.842.4615</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-400" />
                <span className="text-gray-300">info@globaloutreach.org</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-blue-400" />
                <span className="text-gray-300">1234 Mission Lane<br />Global City, GC 12345</span>
              </div>
            </div>
            
            <div className="mt-6">
              <h5 className="font-medium mb-2">Newsletter</h5>
              <p className="text-sm text-gray-400 mb-3">
                Stay updated with our latest news and updates.
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-l-md focus:outline-none focus:border-blue-400 text-white"
                />
                <button className="bg-blue-600 px-4 py-2 rounded-r-md hover:bg-blue-700 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © {new Date().getFullYear()} Global Outreach International. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">
                Terms of Use
              </Link>
              <Link href="/financial" className="text-gray-400 hover:text-white transition-colors">
                Financial Accountability
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
