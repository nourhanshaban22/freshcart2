import { faShieldHalved, faStar, faTruckFast, faUserPlus } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Image from "next/image";
import person from '../../../../assets/images/review-author.png'
export default function SingupHero() {
  return <>
  <div className='p-4 space-y-8'>
      <div className='welcom-div mb-6'>
        <h1 className='text-4xl font-bold'>Welcome to <span className='text-primary-600'>FreshCart</span></h1>
        <p className='text-lg mt-2'>Join thousands of happy customers who enjoy fresh groceries
           delivered right to their doorstep.</p>
      </div>
      <ul className='space-y-4 *:flex *:items-center *:gap-4'>
        <li className=''>
          <div className='flex items-center gap-4'>
            <div className='icon size-12 text-xl rounded-full flex items-center justify-center bg-primary-200'>
               <FontAwesomeIcon icon={faStar}  className='text-primary-600 '/>
            </div>
            <div className='content'>
              <h3 className=' font-semibold text-xl'>Premium Quality</h3>
              <p className='text-gray-600'>Premium quality products sourced from trusted suppliers.</p>
            </div>
          </div>
        </li>
        <li>
          <div className='flex items-center gap-4'>
            <div className='icon size-12 text-xl rounded-full flex items-center justify-center bg-primary-200'>
              <FontAwesomeIcon icon={faTruckFast} className='text-primary-600' />
            </div>
            <div>
              <h3 className='font-semibold text-xl'>Fast Delivery</h3>
              <p className='text-gray-600'>Same-day delivery available in most areas.</p>
            </div>
          </div>
        </li>
        <li>
          <div className='flex items-center gap-4'>
            <div className='icon size-12 text-xl rounded-full flex items-center justify-center bg-primary-200'>
              <FontAwesomeIcon icon={faShieldHalved} className='text-primary-600' />
            </div>
            <div>
              <h3 className='font-semibold text-xl'>Secure Shopping</h3>
              <p className='text-gray-600'>Your data and payments are completely secure.</p>
            </div>
          </div>
        </li>
      </ul>
      <div className='review p-6 shadow-lg rounded-lg bg-white'> 
           <div className='flex items-center gap-4'>
           <Image
                                src={person}
                                alt="review author"
                                priority
                                className='size-12 rounded-full '
                            />
           <div>
            <h3>Sarah Johnson</h3>
            <div className='rating'>
              <FontAwesomeIcon icon={faStar} className='text-yellow-400 ' />
              <FontAwesomeIcon icon={faStar} className='text-yellow-400 ' />
              <FontAwesomeIcon icon={faStar} className='text-yellow-400 ' />
              <FontAwesomeIcon icon={faStar} className='text-yellow-400 ' />
              <FontAwesomeIcon icon={faStar} className='text-yellow-400 ' />
            </div>
           </div>
           </div>
           <blockquote className='text-gray-600 italic py-5'>
               <p>"FreshCart has transformed my shopping experience. The quality of the
               products is outstanding, and the delivery is always on time. Highly
               recommend!"</p>
           </blockquote>
      </div>

    </div>
  </>
}
