'use server'
import axios, { AxiosRequestConfig } from "axios"
import { CategoriesResponse } from "../type/Catigory.types"

export async function getAllCatigories():Promise<CategoriesResponse>{
    try {
        const options:AxiosRequestConfig={
                    url:'https://ecommerce.routemisr.com/api/v1/categories',
                    method:"GET" 
                }
            const {data}= await axios.request(options)   
            return data  
        
    } catch (error) {
        throw error
        
    }
}