'use client'
import Link from "next/link";
import { Product } from "../type/Product.types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { addProductToCart } from "@/features/cart/server/cart.actions";
import { toast } from "react-toastify";
import Ratings from "@/components/ui/Ratings";
export default function ProductCard({ info }: { info: Product }) {
  const {
    id,
    category,
    title,
    imageCover,
    ratingsAverage,
    ratingsQuantity,
    price,
    priceAfterDiscount,
  } = info;

  const onSale = priceAfterDiscount ? priceAfterDiscount < price : false;

  const discountPercentage = priceAfterDiscount
    ? Math.round(((price - priceAfterDiscount) / price) * 100)
    : 0;
     const handleAddToCart =async () => {
      try{
      const response= await addProductToCart({productId:id})
      if(response.status==="success"){
        toast.success(response.message);
      }
      }
      catch(error){
        toast.error("failed to add product to cart")
     }
    }

  return (
    <div className="product-card bg-white border border-gray-200 rounded-lg overflow-hidden">
      <div className="relative">
        <img
          className="w-full h-60 object-contain bg-white"
          alt={title}
          src={imageCover}
        />

        {onSale && (
          <div className="absolute top-3 left-3">
            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded">
              -{discountPercentage}%
            </span>
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="text-xs text-gray-500 mb-1">
          {category.name}
        </div>

        <h3 className="font-medium mb-1 cursor-pointer">
          <Link className="line-clamp-2" href={`/products/${id}`}>
            {title}
          </Link>
        </h3>

        <div className="flex items-center mb-2">
        <Ratings rating={ratingsAverage}/>
       <span className="text-xs text-gray-500 ml-2">
        {ratingsAverage} ({ratingsQuantity})
      </span>
       </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-lg font-bold text-primary-600">
              {onSale ? priceAfterDiscount : price} EGP
            </span>

            {onSale && (
              <span className="text-sm text-gray-500 ml-2 line-through">
                {price}
              </span>
            )}
          </div>

          <button
            className="bg-primary-600 text-white h-10 w-10 rounded-full flex items-center justify-center hover:bg-primary-700"
            onClick={handleAddToCart}
          >
            <FontAwesomeIcon icon={faPlus} />
          </button>
        </div>
      </div>
    </div>
  );
}
