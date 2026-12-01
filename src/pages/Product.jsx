
import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { getAllProducts } from '../services/axiosProduct'
import { useNavigate, useSearchParams, useLocation } from 'react-router-dom'
import { FaHeart, FaArrowRight } from 'react-icons/fa'
import {
    addToWishlist,
    removeFromWishlist,
    getWishlist
} from '../services/wishlistService'

function Products() {

    const [products, setProducts] = useState([])
    const [category, setCategory] = useState('all')
    const [loading, setLoading] = useState(true)
    const [wishlist, setWishlist] = useState(getWishlist())

    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const location = useLocation()

    const searchTerm = searchParams.get('search') || ''
    const selectedCategory = searchParams.get('category') || 'all'

    // Fetch products
    useEffect(() => {
        getAllProducts()
            .then(data => {
                setProducts(data)
                setLoading(false)
            })
            .catch(error => {
                console.log(error)
                setLoading(false)
            })
    }, [])

    // Sync category with header navigation
    useEffect(() => {
        setCategory(selectedCategory)
    }, [selectedCategory])

    // Filter products
    const filteredProducts = products.filter(item => {
        const matchesCategory =
            category === 'all' || item.category === category

        const matchesSearch =
            item.name.toLowerCase().includes(searchTerm.toLowerCase())

        return matchesCategory && matchesSearch
    })

    // Scroll to collection when requested
    useEffect(() => {
        if (location.hash === '#collection') {
            setTimeout(() => {
                document.getElementById('collection')?.scrollIntoView({
                    behavior: 'smooth'
                })
            }, 100)
        }
    }, [location])

    // Wishlist
    const handleWishlist = (item) => {
        const exists = wishlist.find(product => product.id === item.id)

        if (exists) {
            removeFromWishlist(item.id)
        } else {
            addToWishlist(item)
        }

        setWishlist(getWishlist())
    }

    const categories = ['all', 'shoes', 'clothing', 'equipment', 'fitness']

    return (
        <>
            <Header />

            {/* Hero Section */}
            <section className="bg-black text-white relative overflow-hidden">
                <div className="container mx-auto px-6 py-20 md:py-28 flex flex-col md:flex-row items-center">

                    <div className="md:w-1/2 z-10">

                        <p className="text-lime-400 uppercase tracking-[0.3em] text-xs md:text-sm font-bold mb-5">
                            Gear Up. Go Beyond.
                        </p>

                        <h1 className="text-5xl md:text-7xl font-black uppercase leading-tight">
                            Unleash <br />
                            Your <span className="text-lime-400">Game.</span>
                        </h1>

                        <p className="text-gray-400 mt-6 max-w-md leading-relaxed">
                            Discover performance footwear, sportswear and
                            equipment built for every challenge.
                        </p>

                        <button
                            onClick={() => document.getElementById('collection')?.scrollIntoView({
                                behavior: 'smooth'
                            })}
                            className="mt-8 bg-lime-400 text-black font-extrabold px-8 py-4 uppercase tracking-wider hover:bg-white transition flex items-center gap-3"
                        >
                            Shop Now <FaArrowRight />
                        </button>

                    </div>

                    <div className="md:w-1/2 mt-12 md:mt-0 md:pl-10">
                        <img
                            src="https://images.unsplash.com/photo-1530549387789-4c1017266635"
                            alt="Athlete training"
                            className="w-full h-80 md:h-[450px] object-cover"
                        />
                    </div>

                </div>
            </section>

            {/* Products Section */}
            <section id="collection" className="bg-gray-100 py-16">

                <div className="container mx-auto px-5">

                    {/* Collection Heading */}
                    <div className="flex flex-col md:flex-row justify-between items-center mb-10">

                        <div>
                            <p className="text-lime-600 font-bold uppercase tracking-[0.25em] text-xs mb-2">
                                Find Your Edge
                            </p>

                            <h2 className="text-3xl md:text-4xl font-black uppercase">
                                Shop The Collection
                            </h2>
                        </div>

                        <p className="text-gray-500 mt-3 md:mt-0 text-sm">
                            {filteredProducts.length} Products Available
                        </p>

                    </div>

                    {/* Category Buttons */}
                    <div className="flex flex-wrap gap-3 mb-10">

                        {categories.map(item => (
                            <button
                                key={item}
                                onClick={() => setCategory(item)}
                                className={`px-6 py-3 text-xs font-extrabold uppercase tracking-wider transition ${
                                    category === item
                                        ? 'bg-black text-lime-400'
                                        : 'bg-white text-gray-700 hover:bg-lime-400 hover:text-black'
                                }`}
                            >
                                {item}
                            </button>
                        ))}

                    </div>

                    {/* Product Grid */}
                    {loading ? (
                        <p className="text-center py-20 font-bold uppercase">
                            Loading products...
                        </p>
                    ) : filteredProducts.length === 0 ? (
                        <p className="text-center py-20 text-gray-500">
                            No products found.
                        </p>
                    ) : (

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

                            {filteredProducts.map(item => (

                                <div
                                    key={item.id}
                                    className="group cursor-pointer bg-white border border-gray-200 hover:border-lime-400 transition duration-300"
                                    onClick={() => navigate(`/product/${item.id}`)}
                                >

                                    {/* Product Image */}
                                    <div className="bg-gray-200 overflow-hidden relative">

                                        <span className="absolute top-3 left-3 z-10 bg-black text-lime-400 text-xs font-bold uppercase px-3 py-2">
                                            {item.category}
                                        </span>

                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                handleWishlist(item)
                                            }}
                                            className="absolute top-3 right-3 z-10 bg-white p-3 rounded-full hover:bg-lime-400 transition"
                                            aria-label="Add to wishlist"
                                        >
                                            <FaHeart
                                                className={
                                                    wishlist.some(product => product.id === item.id)
                                                        ? 'text-red-500'
                                                        : 'text-gray-400'
                                                }
                                            />
                                        </button>

                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-full h-72 object-cover group-hover:scale-110 transition duration-500"
                                        />

                                    </div>

                                    {/* Product Details */}
                                    <div className="p-5">

                                        <h3 className="text-base font-extrabold uppercase tracking-wide min-h-12">
                                            {item.name}
                                        </h3>

                                        <div className="flex justify-between items-center mt-4">

                                            <p className="text-xl font-black">
                                                ₹{item.price}
                                            </p>

                                            <span className="bg-lime-400 text-black text-xs font-extrabold px-3 py-2 uppercase flex items-center gap-2">
                                                View <FaArrowRight />
                                            </span>

                                        </div>

                                    </div>

                                </div>

                            ))}

                        </div>

                    )}

                </div>

            </section>

            <Footer />
        </>
    )
}

export default Products
