import React from 'react';
import { Link } from 'react-router-dom';

const FeaturedCard = ({ artifact }) => {
  const { artifact_image, artifact_name, short_description, likeCount, _id } = artifact;

  return (
    <div className='px-4 md:px-6 lg:px-8'>
      <div className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-xl transition-shadow duration-300">
        <img
          src={artifact_image}
          alt={artifact_name}
          className="w-full h-48 object-cover"
        />
        <div className="p-4">
          <h2 className="text-xl font-bold text-gray-800">{artifact_name}</h2>
          <p className="text-gray-600 text-sm mt-2 line-clamp-3">
            {short_description}
          </p>
          <div className="flex justify-between items-center mt-4">
            <span className="text-sm text-red-500 font-medium">
              ❤️ {likeCount ?? 0} Likes
            </span>
            <Link to={`/artifact/${_id}`}>
              <button className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700">
                View Details
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedCard;
