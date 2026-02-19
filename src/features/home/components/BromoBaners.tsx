
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTruck,
  faArrowRotateLeft,
  faShieldHalved,
  faHeadset,
} from "@fortawesome/free-solid-svg-icons";
export default function BromoBaners() {
  return <>
  <section id="features" className="py-10 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          {/* Feature 1 */}
          <div className="flex items-center p-4 border border-gray-100 rounded-lg shadow-lg hover:scale-105 transition-all duration-300 ">
            <div className="h-12 w-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
              <FontAwesomeIcon icon={faTruck} className="text-xl" />
            </div>
            <div className="ms-3">
              <h3 className="font-medium">Free Delivery</h3>
              <p className="text-sm text-gray-500">Orders $50 or more</p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="flex items-center p-4 border border-gray-100 rounded-lg shadow-lg hover:scale-105 transition-all duration-300 ">
            <div className="h-12 w-12 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center">
              <FontAwesomeIcon icon={faArrowRotateLeft} className="text-xl" />
            </div>
            <div className="ms-3">
              <h3 className="font-medium">30 Days Return</h3>
              <p className="text-sm text-gray-500">Satisfaction guaranteed</p>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="flex items-center p-4 border border-gray-100 rounded-lg shadow-lg hover:scale-105 transition-all duration-300 ">
            <div className="h-12 w-12 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center">
              <FontAwesomeIcon icon={faShieldHalved} className="text-xl" />
            </div>
            <div className="ms-3">
              <h3 className="font-medium">Secure Payment</h3>
              <p className="text-sm text-gray-500">100% protected checkout</p>
            </div>
          </div>

          {/* Feature 4 */}
          <div className="flex items-center p-4 border border-gray-100 rounded-lg shadow-lg hover:scale-105 transition-all duration-300 ">
            <div className="h-12 w-12 bg-fuchsia-200 text-fuchsia-600 rounded-full flex items-center justify-center">
              <FontAwesomeIcon icon={faHeadset} className="text-xl" />
            </div>
            <div className="ms-3">
              <h3 className="font-medium">24/7 Support</h3>
              <p className="text-sm text-gray-500">Ready to help anytime</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  </>
}
