import React from 'react'
import { FaStar } from "react-icons/fa";

const RatingCard = ({rating =0}) => {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => {
        const fillPercentage = Math.min(
          Math.max((rating - (star - 1)) * 100, 0),
          100
        );

        return (
          <div key={star} className="relative text-gray-300">
            {/* Empty star */}
            <FaStar className="text-gray-400/30 text-lg" />

            {/* Filled star */}
            <div
              className="absolute top-0 left-0 overflow-hidden"
              style={{ width: `${fillPercentage}%` }}
            >
              <FaStar className="text-yellow-400 text-lg" />
            </div>
          </div>
        );
      })}
    </div>
  )
}

export default RatingCard