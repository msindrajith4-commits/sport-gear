import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { getWishlist, removeFromWishlist } from '../services/wishlistService'
import { FaHeart } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'

function Wishlist() {

    const [wishlist, setWishlist] = useState([])
    const navigate = useNavigate()

    useEffect(() => {
        setWishlist(getWishlist())
    }, [])

    const handleRemove = (id) => {
        removeFromWishlist(id)
        setWishlist(getWishlist())
    }

    return (
        <>
            <Header />

            <div className="container mx-auto px-5 py-12">

                <h1 className="text-3xl font-semibold text-center mb-10">
                    My Wishlist
                </h1>

                {wishlist.length === 0 ? (
                    <p className="text-center text-gray-500">
                        Your wishlist is empty.
                    </p>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

                        {wishlist.map(item => (
                            <div key={item.id}>

                                <div
                                    className="cursor-pointer"
                                    onClick={() => navigate(`/product/${item.id}`)}
                                >
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-80 object-cover"
                                    />
                                </div>

                                <div className="mt-4">
                                    <h2 className="font-medium">{item.name}</h2>
                                    <p className="font-semibold mt-2">₹{item.price}</p>

                                    <button
                                        onClick={() => handleRemove(item.id)}
                                        className="text-red-500 mt-3 flex items-center gap-2"
                                    >
                                        <FaHeart /> Remove from Wishlist
                                    </button>
                                </div>

                            </div>
                        ))}

                    </div>
                )}

            </div>

            <Footer />
        </>
    )
}

export default Wishlist
