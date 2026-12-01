export const addToCart = (product) => {
    let cart = JSON.parse(sessionStorage.getItem('cart')) || []
    window.dispatchEvent(new Event('cartUpdated'))

    const existing = cart.find(
        item => item.id === product.id && item.size === product.size
    )

    if (existing) {
        existing.quantity += 1
    } else {
        cart.push({
            ...product,
            quantity: 1
        })
    }

    sessionStorage.setItem('cart', JSON.stringify(cart))
}

export const getCart = () => {
    return JSON.parse(sessionStorage.getItem('cart')) || []
}

export const removeFromCart = (id, size) => {
    let cart = getCart().filter(
        item => !(item.id === id && item.size === size)
    )

    sessionStorage.setItem('cart', JSON.stringify(cart))
    window.dispatchEvent(new Event('cartUpdated'))
}

export const updateQuantity = (id, size, quantity) => {
    let cart = getCart()

    cart = cart.map(item => {
        if (item.id === id && item.size === size) {
            return { ...item, quantity }
        }
        return item
    })

    sessionStorage.setItem('cart', JSON.stringify(cart))
    window.dispatchEvent(new Event('cartUpdated'))
}