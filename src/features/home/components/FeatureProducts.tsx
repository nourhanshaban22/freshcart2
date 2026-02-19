
import ProductCarts from '@/features/products/components/ProductCarts'
import { getProducts } from '@/features/products/server/product.action'

export default async function FeatureProducts() {
            
    const response= await getProducts()

  return <>
    <section className='py-10'>
        <div className='container mx-auto'>
            <div className='flex items-center gap-2 my-8'>
                <div className='h-8 w-1.5 bg-linear-to-b from-emerald-500 to-emerald-700 rounded-full'></div>
             <h2 className='font-bold text-2xl'>Featured <span className='text-primary-600'>Products</span> </h2>

            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6'>

                {
                  response.data.map((product)=> <ProductCarts key={product._id} info={product} /> )
                }

            </div>
        </div>
    </section>
  </>
}
