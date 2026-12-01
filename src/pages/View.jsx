import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { get } from '../api/axiosService'
import { addToCart } from '../services/cartService'

function View() {

    const { id } = useParams()
    const [product, setProduct] = useState(null)
    const [size, setSize] = useState('')
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        get(`/products/${id}`)
            .then(res => {
                setProduct(res.data)
                setLoading(false)
            })
            .catch(error => {
                console.log(error)
                setLoading(false)
            })
    }, [id])

    if (loading) return <p className="text-center py-20">Loading...</p>

    if (!product) return <p className="text-center py-20">Product not found.</p>

    return (
        <>
            <Header />

            <div className="container mx-auto px-5 py-16 grid md:grid-cols-2 gap-12">

                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-[550px] object-cover"
                />

                <div className="flex flex-col justify-center">

                    <p className="uppercase tracking-widest text-gray-500">
                        {product.category}
                    </p>

                    <h1 className="text-4xl font-semibold mt-3">
                        {product.name}
                    </h1>

                    <h2 className="text-2xl mt-5">₹{product.price}</h2>

                    <p className="text-gray-600 mt-6">
                        {product.description}
                    </p>

                    <h3 className="font-semibold mt-8 mb-3">Select Size</h3>

                    <div className="flex gap-3">
                        {product.sizes?.map(s => (
                            <button
                                key={s}
                                onClick={() => setSize(s)}
                                className={`border px-5 py-2 ${size === s ? 'bg-black text-white' : ''}`}
                            >
                                {s}
                            </button>
                        ))}
                    </div>

                    <p className="mt-5 text-sm text-gray-500">
                        Stock available: {product.stock}
                    </p>

                    <button
                        disabled={!size || product.stock <= 0}
                        onClick={() => {
    addToCart({ ...product, size })
    alert('Product added to cart!')
}}
                        className="bg-black text-white py-4 mt-6 disabled:bg-gray-400"
                    >
                        Add to Cart
                    </button>

                </div>
            </div>

            <Footer />
        </>
    )
}

export default View