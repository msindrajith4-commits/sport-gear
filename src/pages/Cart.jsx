import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { getCart, removeFromCart, updateQuantity } from '../services/cartService'

function Cart() {

    const [cartItems, setCartItems] = useState([])

    useEffect(() => {
        setCartItems(getCart())
    }, [])

    const handleRemove = (id, size) => {
        removeFromCart(id, size)
        setCartItems(getCart())
    }

    const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    )

    const handleQuantity = (id, size, quantity) => {
    if (quantity < 1) return

    updateQuantity(id, size, quantity)
    setCartItems(getCart())
}

    return (
        <>
            <Header />

            <div className="container mx-auto px-5 py-12">
                <h1 className="text-3xl font-semibold text-center mb-10">
                    Your Shopping Cart
                </h1>

                {cartItems.length === 0 ? (
                    <p className="text-center text-gray-500">
                        Your cart is empty.
                    </p>
                ) : (
                    <>
                        <div className="space-y-6">
                            {cartItems.map(item => (
                                <div key={`${item.id}-${item.size}`}
                                    className="flex gap-6 border-b pb-6 items-center">

                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-28 h-32 object-cover"
                                    />

                                    <div className="flex-1">
                                        <h2 className="font-semibold">{item.name}</h2>
                                        <p className="text-gray-500">Size: {item.size}</p>
                                        <p>₹{item.price}</p>
                                        <div className="flex items-center gap-3 mt-3">
    <button
        onClick={() => handleQuantity(item.id, item.size, item.quantity - 1)}
        className="border px-3 py-1"
    >
        -
    </button>

    <span>{item.quantity}</span>

    <button
        onClick={() => handleQuantity(item.id, item.size, item.quantity + 1)}
        className="border px-3 py-1"
    >
        +
    </button>
</div>
                                    </div>

                                    <button
                                        onClick={() => handleRemove(item.id, item.size)}
                                        className="text-red-600 underline"
                                    >
                                        Remove
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div className="text-right mt-10">
                            <h2 className="text-2xl font-semibold">
                                Total: ₹{total}
                            </h2>
                        </div>
                    </>
                )}
            </div>

            <Footer />
        </>
    )
}

export default Cart