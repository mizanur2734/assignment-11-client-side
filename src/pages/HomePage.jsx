import React from 'react';
import Banner from '../components/Banner';
import BecomeAMember from '../components/BecomeAMember';
import UpComingArtifact from '../components/UpComingArtifact';
import FeaturedArt from '../components/FeaturedArt';
import SeeArtifactsBtn from '../components/SeeArtifactsBtn';

const HomePage = () => {
  return (
    <div>
      <Banner />
      <FeaturedArt />
      <SeeArtifactsBtn/>
      <BecomeAMember />
      <UpComingArtifact />
    </div>
  );
};

export default HomePage;
