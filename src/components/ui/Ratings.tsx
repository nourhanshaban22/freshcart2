
import { faStar,  faStarHalfStroke } from "@fortawesome/free-solid-svg-icons";
import {faStar as faStarRegular} from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Ratings({ rating = 0}: { rating: number }) {
  const getStarIcon = (index:number) => {
    const starPosition = index + 1;

    if (rating >= starPosition) {
      return faStar; // Full star
    } else if (rating >= starPosition - 0.5) {
      return faStarHalfStroke; // Half star
    } else {
      return faStarRegular; // Empty star
    }
  };

  return (
    <div className="text-yellow-400">
      {Array.from({ length: 5 }, (_, index) => (
        <FontAwesomeIcon key={index} icon={getStarIcon(index)} className="w-2" />
      ))}
    </div>
  );
}

