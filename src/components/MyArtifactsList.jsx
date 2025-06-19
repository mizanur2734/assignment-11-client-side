import React, { use, useContext, useState } from "react";
import { Link } from "react-router";
import Swal from "sweetalert2";
import { AuthContext } from "../context/AuthContext";
import Loading from "./Loading";

const MyArtifactsList = ({ artifactCreateByEmail }) => {
  const myArtifacts = use(artifactCreateByEmail);
  const {loading} = useContext(AuthContext)
  const [artifact, SetArtifact] = useState([])
  const {_id} = myArtifacts

  if(loading){
    return <Loading/>
  }
    
  const handleUpdate = () =>{
    console.log(handleUpdate)
  }
  const handleDelete = (_id) =>{
    console.log(handleDelete)
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`https://historical-artifacts-tracker-server-ten.vercel.app/artifacts/${_id}`,
          {
            method: "DELETE",
          }
        )
          .then((res) => res.json())
          .then((data) => {
            console.log(data)
            if (data.deletedCount) {
              const remainingArtifact = artifact?.filter(
                (artifactItem) => artifactItem?._id != _id
              );
              SetArtifact(remainingArtifact);
            }
          });

        Swal.fire({
          title: "Deleted!",
          text: "Your Services has been deleted.",
          icon: "success",
        });
    }
   });
  }

  return (
    <div className="px-4 md:px-6 lg:px-8 my-8">
      <div className="overflow-x-auto">
        <table className="table table-zebra">
          {/* head */}
          <thead>
            <tr>
              <th>Name</th>
              <th>Description</th>
              <th>Update</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {/* row 1 */}
            {myArtifacts.map((artifact) => (
              <tr key={artifact._id}>
                <td>{artifact.artifact_name}</td>
                <td>{artifact.short_description}</td>
                <td><Link to={`/myUpdate/${artifact._id}`} className="btn btn-primary" onClick={handleUpdate}>Update Button</Link></td>
                <td><button className="btn btn-primary" onClick={() =>handleDelete(artifact._id)}>Delete Button</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyArtifactsList;
