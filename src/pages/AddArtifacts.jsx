import React, { useContext } from "react";
import Swal from "sweetalert2";
import { AuthContext } from "../context/AuthContext";
import Loading from "../components/Loading";
import { Helmet } from "react-helmet";

const AddArtifacts = () => {

   const { user, loading } = useContext(AuthContext);
  if(loading){
    return <Loading/>
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const newArtifact = {
      artifact_name: form.name.value,
      artifact_image: form.image.value,
      artifact_type: form.type.value,
      historical_context: form.context.value,
      short_description: form.description.value,
      created_at: form.created.value,
      discovered_at: form.discovered.value,
      discovered_by: form.discoveredBy.value,
      present_location: form.location.value,
      adder_name: user?.displayName,
      adder_email: user?.email,
      likeCount: 0,
    };

    fetch("https://historical-artifacts-tracker-server-ten.vercel.app/artifacts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newArtifact),
    })
      .then((res) => res.json())
      .then(() => {
        Swal.fire({
          icon: "success",
          title: "Artifact Added!",
          text: "Your artifact has been saved successfully.",
        });
      })
      .catch((err) => {
        console.error(err);
        Swal.fire("Error!", "Something went wrong.", "error");
      });
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded shadow mt-10">
      <Helmet><title>Add Artifacts</title></Helmet>
      <h2 className="text-3xl font-bold mb-6 text-center text-black">Add New Artifact</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          name="name"
          className="input input-bordered w-full"
          placeholder="Artifact Name"
          required
        />
        <input
          name="image"
          className="input input-bordered w-full"
          placeholder="Image URL"
          required
        />

        <select name="type" className="select select-bordered w-full" required>
          <option value="">Select Type</option>
          <option value="Tools">Tools</option>
          <option value="Weapons">Weapons</option>
          <option value="Documents">Documents</option>
          <option value="Writings">Writings</option>
        </select>
        <input
          name="context"
          className="input input-bordered w-full"
          placeholder="Historical Context"
          required
        />

        <input
          name="description"
          className="input input-bordered w-full"
          placeholder="Short Description"
          required
        />
        <input
          name="created"
          className="input input-bordered w-full"
          placeholder="Created At (e.g., 100 BC)"
          required
        />

        <input
          name="discovered"
          className="input input-bordered w-full"
          placeholder="Discovered At (e.g., 1799)"
          required
        />
        <input
          name="discoveredBy"
          className="input input-bordered w-full"
          placeholder="Discovered By"
          required
        />

        <input
          name="location"
          className="input input-bordered w-full"
          placeholder="Present Location"
          required
        />
        
        <input readOnly value={user?.displayName} className="input input-bordered w-full" />
        <input readOnly value={user?.email} className="input input-bordered w-full" />

        {/* Submit Button - full width across 2 columns */}
        <div className="md:col-span-2">
          <button type="submit" className="btn btn-primary w-full">
            Add Artifact
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddArtifacts;
