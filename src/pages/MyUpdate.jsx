import axios from "axios";
import React from "react";
import { useLoaderData } from "react-router";
import Swal from "sweetalert2";

const MyUpdate = () => {
  const updates = useLoaderData();
  const { _id } = updates;
  const handleUpdate = (e) => {
    e.preventDefault();
    const form = e.target;
    console.log(handleUpdate);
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
    };
    console.log(newArtifact);
    axios
      .put(`https://historical-artifacts-tracker-server-ten.vercel.app/artifacts/${_id}`, newArtifact)
      .then((res) => {
        console.log(res.data);
        Swal.fire({
          title: "updated success!",
          icon: "success",
          draggable: true,
        });
      });
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded shadow mt-10">
      <h2 className="text-3xl font-bold mb-6 text-center text-black">
        Add New Artifact
      </h2>
      <form
        onSubmit={handleUpdate}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        <input
          name="name"
          className="input input-bordered w-full"
          defaultValue={updates.artifact_name}
        />
        <input
          name="image"
          className="input input-bordered w-full"
          defaultValue={updates.artifact_image}
        />

        <select name="type" className="select select-bordered w-full">
          <option value="">Select Type</option>
          <option value="Tools">Tools</option>
          <option value="Weapons">Weapons</option>
          <option value="Documents">Documents</option>
          <option value="Writings">Writings</option>
        </select>
        <input
          name="context"
          className="input input-bordered w-full"
          defaultValue={updates.historical_context}
        />

        <input
          name="description"
          className="input input-bordered w-full"
          defaultValue={updates.short_description}
        />
        <input
          name="created"
          className="input input-bordered w-full"
          defaultValue={updates.created_at}
        />

        <input
          name="discovered"
          className="input input-bordered w-full"
          defaultValue={updates.discovered_at}
        />
        <input
          name="discoveredBy"
          className="input input-bordered w-full"
          defaultValue={updates.discovered_by}
        />

        <input
          name="location"
          className="input input-bordered w-full"
          defaultValue={updates.present_location}
        />

        {/* Submit Button - full width across 2 columns */}
        <div className="md:col-span-2">
          <button type="submit" className="btn btn-primary w-full">
            Update
          </button>
        </div>
      </form>
    </div>
  );
};

export default MyUpdate;
