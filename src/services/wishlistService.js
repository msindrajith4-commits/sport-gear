export const getWishlist = () => {
    return JSON.parse(sessionStorage.getItem('wishlist')) || []
}

export const addToWishlist = (product) => {
    let wishlist = getWishlist()

    const exists = wishlist.find(item => item.id === product.id)

    if (!exists) {
        wishlist.push(product)
    }

    sessionStorage.setItem('wishlist', JSON.stringify(wishlist))
    window.dispatchEvent(new Event('wishlistUpdated'))
}

export const removeFromWishlist = (id) => {
    let wishlist = getWishlist().filter(item => item.id !== id)

    sessionStorage.setItem('wishlist', JSON.stringify(wishlist))
    window.dispatchEvent(new Event('wishlistUpdated'))
}