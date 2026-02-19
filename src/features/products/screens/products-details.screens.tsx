import React from 'react'
import { getProductByid } from '../server/product.action'
import ProductInfo from '../components/ProductDetails/ProductInfo'


export default async function ProductsDetailsScreens({productid}:{productid:string}) {

    const response= await getProductByid({id:productid})
  return <>
   <ProductInfo product={response.data}/>
  </>
}
