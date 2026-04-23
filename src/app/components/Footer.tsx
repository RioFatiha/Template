import { Facebook, Twitter, Instagram } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { HeartLogo } from "./HeartLogo";

export function Footer() {
  return (
    <footer className="relative bg-gray-800 text-white py-12 overflow-hidden">
      {/* Background Image - Medical healthcare charity volunteers - MORE VISIBLE */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1589104759909-e355f8999f7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxtZWRpY2FsJTIwaGVhbHRoY2FyZSUyMGNoYXJpdHklMjB2b2x1bnRlZXJzfGVufDF8fHx8MTc1NTk0OTEzM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Medical healthcare charity volunteers"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gray-800/70"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="bg-black/20 p-6 rounded-lg backdrop-blur-sm">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full flex items-center justify-center">
                <HeartLogo className="w-4 h-4 text-white" />
              </div>
              <h4 className="text-xl font-bold">Hope Foundation</h4>
            </div>
            <p className="text-gray-300">
              Making a difference in communities worldwide through your generous support and the power of love.
            </p>
          </div>
          
          <div className="bg-black/20 p-6 rounded-lg backdrop-blur-sm">
            <h5 className="font-semibold mb-4">Quick Links</h5>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Our Programs
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Impact Reports
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Volunteer
                </a>
              </li>
            </ul>
          </div>
          
          <div className="bg-black/20 p-6 rounded-lg backdrop-blur-sm">
            <h5 className="font-semibold mb-4">Support</h5>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
          
          <div className="bg-black/20 p-6 rounded-lg backdrop-blur-sm">
            <h5 className="font-semibold mb-4">Connect</h5>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300 bg-black/20 p-4 rounded-lg backdrop-blur-sm">
          <p>&copy; 2024 Hope Foundation. All rights reserved. EIN: 12-3456789</p>
        </div>
      </div>
    </footer>
  );
}