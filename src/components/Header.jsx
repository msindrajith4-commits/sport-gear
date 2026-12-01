
import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaSearch, FaShoppingBag, FaHeart } from 'react-icons/fa'

function Header() {
    const [wishlistCount, setWishlistCount] = useState(0)
    const [showSearch, setShowSearch] = useState(false)
    const [search, setSearch] = useState('')
    const [cartCount, setCartCount] = useState(0)

    const navigate = useNavigate()

    const handleSearch = (e) => {
        e.preventDefault()
        navigate(`/products?search=${encodeURIComponent(search)}`)
        setShowSearch(false)
    }

    useEffect(() => {
        const updateCartCount = () => {
            const cart = JSON.parse(sessionStorage.getItem('cart')) || []
            const count = cart.reduce((sum, item) => sum + item.quantity, 0)
            setCartCount(count)
        }

        updateCartCount()
        window.addEventListener('cartUpdated', updateCartCount)

        return () => {
            window.removeEventListener('cartUpdated', updateCartCount)
        }
    }, [])

    useEffect(() => {
        const updateWishlistCount = () => {
            const wishlist = JSON.parse(sessionStorage.getItem('wishlist')) || []
            setWishlistCount(wishlist.length)
        }

        updateWishlistCount()
        window.addEventListener('wishlistUpdated', updateWishlistCount)

        return () => {
            window.removeEventListener('wishlistUpdated', updateWishlistCount)
        }
    }, [])

    return (
        <header className="bg-black text-white">

            {/* Top announcement bar */}
            <div className="bg-lime-400 text-black text-center py-2 text-xs font-extrabold uppercase tracking-widest">
                Push Your Limits | Free Shipping Above ₹1999
            </div>

            {/* Main navigation */}
            <div className="container mx-auto px-5 py-5 flex justify-between items-center">

                {/* Logo */}
                <Link to="/" className="text-3xl font-black italic tracking-tighter">
                    SPORT<span className="text-lime-400">ZONE.</span>
                </Link>

                {/* Navigation links */}
                <nav className="hidden md:flex gap-8 text-sm font-bold uppercase tracking-wider">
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
                </nav>

                {/* Action icons */}
                <div className="flex items-center gap-6 text-xl">

                    <button
                        onClick={() => setShowSearch(!showSearch)}
                        className="hover:text-lime-400 transition"
                        aria-label="Search"
                    >
                        <FaSearch />
                    </button>

                    <Link to="/wishlist" className="relative hover:text-lime-400 transition">
                        <FaHeart />

                        {wishlistCount > 0 && (
                            <span className="absolute -top-3 -right-3 bg-lime-400 text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                                {wishlistCount}
                            </span>
                        )}
                    </Link>

                    <Link to="/cart" className="relative hover:text-lime-400 transition">
                        <FaShoppingBag />

                        {cartCount > 0 && (
                            <span className="absolute -top-3 -right-3 bg-lime-400 text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                                {cartCount}
                            </span>
                        )}
                    </Link>

                </div>
            </div>

            {/* Search bar */}
            {showSearch && (
                <form
                    onSubmit={handleSearch}
                    className="flex justify-center px-5 pb-5"
                >
                    <input
                        type="text"
                        placeholder="Search sports products..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="border border-lime-400 bg-gray-900 text-white p-3 w-full max-w-md outline-none"
                    />

                    <button className="bg-lime-400 text-black px-6 font-bold uppercase">
                        Search
                    </button>
                </form>
            )}

        </header>
    )
}

export default Header
