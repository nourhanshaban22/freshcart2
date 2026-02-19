import ProductInfo from '@/features/products/components/ProductDetails/ProductInfo'
import ProductsDetailsScreens from '@/features/products/screens/products-details.screens'
import { getProductByid } from '@/features/products/server/product.action'
 type ProductDetailsPageProps ={
  params: Promise <{id: string}>
 }

export default async function productdetailspage({params}:ProductDetailsPageProps) {
  const {id}= await params
  return <>
     <ProductsDetailsScreens productid={id}/>
  </>
}
