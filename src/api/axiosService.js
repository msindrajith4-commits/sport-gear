
import axiosInstance from './axiosInstance'

export const get = (url) => {
    return axiosInstance.get(url)
}

export const post = (url, data) => {
    return axiosInstance.post(url, data)
}

export const put = (url, data) => {
    return axiosInstance.put(url, data)
}

export const patch = (url, data) => {
    return axiosInstance.patch(url, data)
}

export const deleteData = (url) => {
    return axiosInstance.delete(url)
}


