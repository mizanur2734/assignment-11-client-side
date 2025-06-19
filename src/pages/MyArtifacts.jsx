import React, { Suspense, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import MyArtifactsList from "../components/MyArtifactsList";
import { artifactCreateByEmail } from "../components/MyArtifactsApi";
import Loading from "../components/Loading";
import { Helmet } from "react-helmet";

const MyArtifacts = () => {
  const { user, loading } = useContext(AuthContext);
  if(loading){
    return <Loading/>
  }
  return (
    <div>
    <Helmet><title>My Artifacts</title></Helmet>
      <Suspense fallback={"hello!!"}>
        <MyArtifactsList
          artifactCreateByEmail={artifactCreateByEmail(user.email)}
        ></MyArtifactsList>
      </Suspense>
    </div>
  );
};

export default MyArtifacts;
