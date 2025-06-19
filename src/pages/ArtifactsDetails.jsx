import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const ArtifactDetails = () => {
  const { id } = useParams();
  const [artifact, setArtifact] = useState(null);
  const [likeCount, setLikeCount] = useState(0);
  const [liked, setLiked] = useState(false); 
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`https://historical-artifacts-tracker-server-ten.vercel.app/artifacts/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Artifact not found");
        return res.json();
      })
      .then((data) => {
        setArtifact(data);
        setLikeCount(data.likeCount || 0);
        setLiked(data.userLiked || false);
      })
      .catch((err) => {
        console.error(err);
        setError("Artifact details could not be loaded.");
      });
  }, [id]);

  const handleLikeToggle = () => {
    const newLiked = !liked;

    setLiked(newLiked);
    setLikeCount((prevCount) => (newLiked ? prevCount + 1 : prevCount - 1));

    fetch(`https://historical-artifacts-tracker-server-ten.vercel.app/like/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ liked: newLiked }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.likeCount !== undefined) {
          setLikeCount(data.likeCount);
        } else {
          setLiked(!newLiked);
          setLikeCount((prevCount) =>
            newLiked ? prevCount - 1 : prevCount + 1
          );
          alert("Failed to update like status.");
        }
      })
      .catch((err) => {
        console.error(err);
        setLiked(!newLiked);
        setLikeCount((prevCount) => (newLiked ? prevCount - 1 : prevCount + 1));
        alert("Failed to update like status.");
      });
  };

  if (error) return <p className="text-center text-red-600 mt-4">{error}</p>;
  if (!artifact) return <p className="text-center mt-4">Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-md rounded-lg mt-10">
      <img
        src={artifact.artifact_image}
        alt={artifact.artifact_name}
        className="w-full h-64 object-cover rounded"
      />
      <h2 className="text-3xl font-bold text-gray-800 mt-4">
        {artifact.artifact_name}
      </h2>
      <p className="text-gray-600 mt-2">{artifact.short_description}</p>

      <div className="mt-4 text-gray-700 space-y-1">
        <p>
          <strong>Type:</strong> {artifact.artifact_type}
        </p>
        <p>
          <strong>Created At:</strong> {artifact.created_at}
        </p>
        <p>
          <strong>Discovered At:</strong> {artifact.discovered_at}
        </p>
        <p>
          <strong>Discovered By:</strong> {artifact.discovered_by}
        </p>
        <p>
          <strong>Present Location:</strong> {artifact.present_location}
        </p>
        <p>
          <strong>Added By:</strong> {artifact.adder_name} (
          {artifact.adder_email})
        </p>
      </div>

      <div className="mt-6">
        <button
          onClick={handleLikeToggle}
          className={`px-4 py-2 rounded ${
            liked
              ? "bg-red-600 text-white hover:bg-red-700"
              : "bg-gray-300 text-gray-700 hover:bg-gray-400"
          }`}
        >
          {liked ? "❤️ Liked" : "🤍 Like"} ({likeCount})
        </button>
      </div>
    </div>
  );
};

export default ArtifactDetails;
