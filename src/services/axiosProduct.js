import { get } from '../api/axiosService'

export const getAllProducts = async () => {
    const response = await get('/products')
    return response.data
}