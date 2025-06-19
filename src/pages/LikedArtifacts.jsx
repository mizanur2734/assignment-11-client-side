import React, { useEffect, useState } from "react";

const useAuth = () => {
  return { user: { email: "mizanur@m.com" } };
};

const LikedArtifacts = () => {
  const { user } = useAuth();
  const [likedArtifacts, setLikedArtifacts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.email) {
      fetch(`http://localhost:3000/liked-artifacts?email=${user.email}`)
        .then((res) => res.json())
        .then((data) => {
          setLikedArtifacts(data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [user]);

  if (loading) {
    return <p>Loading...</p>;
  }
  console.log(likedArtifacts);
  if (likedArtifacts.length === 0) {
    return <p>You have not liked any artifacts yet.</p>;
  }

  return (
    <div>
      <h2 className="text-center text-xl mb-2">My Liked Artifacts</h2>
      <ul>
        {likedArtifacts.map((artifact) => (
          <li key={artifact._id}>
            <div className="shadow-md border rounded-lg p-4 max-w-md mx-auto my-4 flex justify-center bg-white">
              <h3 className="text-lg font-semibold text-gray-800">
                {artifact.artifact_name}
              </h3>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LikedArtifacts;
