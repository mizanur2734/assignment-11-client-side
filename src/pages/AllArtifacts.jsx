import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loading from "../components/Loading";
import { AuthContext } from "../context/AuthContext";
import { Helmet } from "react-helmet";

const AllArtifacts = () => {
  const {loading} = useContext(AuthContext)
  const [artifacts, setArtifacts] = useState([]);
  const [search, setSearch] = useState("")

  useEffect(() => {
    fetch(`https://historical-artifacts-tracker-server-ten.vercel.app/searchArtifacts?searchParams=${search}`)
      .then((res) => res.json())
      .then((data) => setArtifacts(data))
      .catch((err) => console.error("Error fetching artifacts:", err));
  }, [search]);

  if(loading){
    return <Loading/>
  }
  console.log('search',search, artifacts)
  return (
    <div className="max-w-7xl mx-auto px-4 py-4">
    <Helmet><title>All Artifacts</title></Helmet>
      <h2 className="text-3xl font-bold text-center mb-2">All Artifacts</h2>
     <input type="text" name="search" id=""  placeholder='Search by name' className='input w-full my-6 p-6 rounded-4xl border-3'  onChange={(e) => setSearch(e.target.value)}/>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {artifacts.map((artifact) => (
          <div
            key={artifact._id}
            className="text-gray-600 rounded-lg shadow-md p-4 border"
          >
            <img
              src={artifact.artifact_image}
              alt={artifact.artifact_name}
              className="w-full h-48 object-cover rounded mb-4"
            />
            <h3 className="text-xl font-semibold mb-2">
              {artifact.artifact_name}
            </h3>
            <p className="text-gray-600">Type: {artifact.artifact_type}</p>
            <p className="text-gray-600">Created: {artifact.created_at}</p>
            <p className="text-gray-600">Location: {artifact.present_location}</p>
            <div className="mt-4">
              <Link
                to={`/artifacts/${artifact._id}`}
                className="btn btn-sm btn-primary w-full"
              >
                View Detail
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllArtifacts;
