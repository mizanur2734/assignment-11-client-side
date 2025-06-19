import React, { useState, useEffect } from "react";
import FeaturedCard from "./FeaturedCard";

const FeaturedArt = () => {
  const [artifacts, setArtifacts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchArtifacts = () => {
    setLoading(true);
    fetch("https://historical-artifacts-tracker-server-ten.vercel.app/artifacts?featured=true") 
      .then((res) => res.json())
      .then((data) => {
        // Sort artifacts by likeCount descending
        const sortedByLikes = data.sort((a, b) => b.likeCount - a.likeCount);
        // Take top 6 artifacts with highest likes
        const topSixArtifacts = sortedByLikes.slice(0, 6);
        setArtifacts(topSixArtifacts);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch artifacts:", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchArtifacts();
  }, []);

  if (loading)
    return (
      <p className="text-center mt-8 text-lg font-medium">
        Loading featured artifacts...
      </p>
    );

  return (
    <div className="mt-12 px-4 md:px-8">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-cyan-700 mb-8">
        Discover the Most Loved Artifacts <br /> from Our Collection
      </h2>
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {artifacts.map((artifact) => (
          <FeaturedCard key={artifact._id} artifact={artifact} />
        ))}
      </div>
    </div>
  );
};

export default FeaturedArt;
