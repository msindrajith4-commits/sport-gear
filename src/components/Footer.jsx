
import React from 'react'
import { Link } from 'react-router-dom'
import { FaInstagram, FaFacebookF, FaTwitter } from 'react-icons/fa'

function Footer() {
    return (
        <footer className="bg-black text-white">

            {/* Main Footer */}
            <div className="container mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">

                {/* Brand */}
                <div className="md:col-span-2">

                    <h2 className="text-3xl font-black italic tracking-tighter">
                        SPORT<span className="text-lime-400">ZONE.</span>
                    </h2>

                    <p className="text-gray-400 mt-5 text-sm leading-relaxed max-w-sm">
                        Train harder. Play stronger. Push beyond your limits
                        with sportswear, footwear and equipment built for
                        every move.
                    </p>

                    <div className="flex gap-5 mt-7 text-xl">
                        <a href="#" aria-label="Instagram" className="hover:text-lime-400 transition">
                            <FaInstagram />
                        </a>

                        <a href="#" aria-label="Facebook" className="hover:text-lime-400 transition">
                            <FaFacebookF />
                        </a>

                        <a href="#" aria-label="Twitter" className="hover:text-lime-400 transition">
                            <FaTwitter />
                        </a>
                    </div>

                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-lime-400 font-extrabold uppercase tracking-widest mb-5">
                        Explore
                    </h3>

                    <div className="flex flex-col gap-4 text-gray-400 text-sm">
                        <Link to="/" className="hover:text-lime-400 transition">
                            Home
                        </Link>

                        <Link to="/#collection" className="hover:text-lime-400 transition">
                            Shop All
                        </Link>

                        <Link to="/products?category=shoes#collection" className="hover:text-lime-400 transition">
                            Shoes
                        </Link>

                        <Link to="/products?category=clothing#collection" className="hover:text-lime-400 transition">
                            Clothing
                        </Link>

                        <Link to="/products?category=equipment#collection" className="hover:text-lime-400 transition">
                            Equipment
                        </Link>

                        <Link to="/products?category=fitness#collection" className="hover:text-lime-400 transition">
                            Fitness
                        </Link>
                    </div>
                </div>

                {/* Customer Support */}
                <div>
                    <h3 className="text-lime-400 font-extrabold uppercase tracking-widest mb-5">
                        Support
                    </h3>

                    <div className="flex flex-col gap-4 text-gray-400 text-sm">
                        <p>Customer Support</p>
                        <p>Shipping Information</p>
                        <p>Returns & Exchanges</p>
                        <p>Contact Us</p>
                        <p className="text-white">
                            support@sportzone.com
                        </p>
                    </div>
                </div>

            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-800">

                <div className="container mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-3">

                    <p className="text-gray-500 text-xs">
                        © 2026 SportZone. All rights reserved.
                    </p>

                    <p className="text-lime-400 text-xs font-bold uppercase tracking-widest">
                        Built For Performance. Designed For Champions.
                    </p>

                </div>

            </div>

        </footer>
    )
}

export default Footer
