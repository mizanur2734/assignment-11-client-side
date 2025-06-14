import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const ArtifactDetails = () => {
  const { id } = useParams();
  const [artifact, setArtifact] = useState(null);
  const [likeCount, setLikeCount] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`http://localhost:3000/artifacts/${id}`)
      .then(res => {
        if (!res.ok) throw new Error("Artifact not found");
        return res.json();
      })
      .then(data => {
        setArtifact(data);
        setLikeCount(data.likeCount || 0);
      })
      .catch(err => {
        console.error(err);
        setError("Artifact details could not be loaded.");
      });
  }, [id]);

  const handleLike = () => {
    fetch(`http://localhost:3000/like/${id}`, {
      method: "PATCH",
    })
      .then(res => {
        return res.json();
      })
      .then(data => {
        console.log(data)
        if (data.likeCount !== undefined) {
          setLikeCount(likeCount + 1);
        }
      })
      .catch(err => {
        console.error(err);
        alert("Failed to like this artifact.");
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
        <p><strong>Type:</strong> {artifact.artifact_type}</p>
        <p><strong>Created At:</strong> {artifact.created_at}</p>
        <p><strong>Discovered At:</strong> {artifact.discovered_at}</p>
        <p><strong>Discovered By:</strong> {artifact.discovered_by}</p>
        <p><strong>Present Location:</strong> {artifact.present_location}</p>
        <p><strong>Added By:</strong> {artifact.adder_name} ({artifact.adder_email})</p>
      </div>

      <div className="mt-6">
        <button
          onClick={handleLike}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          ❤️ Like ({likeCount})
        </button>
      </div>
    </div>
  );
};

export default ArtifactDetails;
