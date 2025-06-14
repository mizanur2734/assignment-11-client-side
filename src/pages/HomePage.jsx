import React from 'react';
import Banner from '../components/Banner';
import BecomeAMember from '../components/BecomeAMember';
import UpComingArtifact from '../components/UpComingArtifact';
import FeaturedArt from '../components/FeaturedArt';

const HomePage = () => {
  return (
    <div>
      <Banner />
      <FeaturedArt />
      <BecomeAMember />
      <UpComingArtifact />
    </div>
  );
};

export default HomePage;
