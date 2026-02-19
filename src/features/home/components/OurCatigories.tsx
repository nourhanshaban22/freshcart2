import { getAllCatigories } from '@/features/catigories/server/catigories.action'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Image from 'next/image'
import Link from 'next/link'


export default async function OurCatigories() {
  const response= await getAllCatigories()
  
  
  return <>
  <section>
    <div className='container my-10'>
       <div className='flex items-center justify-between'>
        <div className='flex items-center gap-3 my-8'>
          <div className='h-8 w-1.5 bg-linear-to-b from-emerald-500 to-emerald-700 rounded-full'></div>
             <h2 className='font-bold text-2xl'>Shop By <span>Category</span> </h2>
        
        </div>
        <Link href={'/catigory'} className='text-primary-600'>
          <span>View All Categories</span>
          <FontAwesomeIcon icon={faArrowRight} className='ml-2' />
        </Link>
       </div>
       <div className='grid md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4'>
       { response.data.map((category)=>(
         <Link href={`/catigories/${category._id}`}
         key={category._id}
          className='card cursor-pointer py-4 px-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200 flex flex-col items-center gap-3 bg-white'>
        <div className='h-20 w-20 bg-primary-100 overflow-hidden mx-auto rounded-full flex items-center justify-center '>
            <Image
              width={300}
              height={300}
               src={category.image}
              alt={category.name}
              priority
              className='w-full h-full object-cover  '
            />
          </div>
          <h3 className=''>{category.name}</h3>
        </Link>

       ))
         
       }

       </div>
    </div>
  </section>

  </>
}
