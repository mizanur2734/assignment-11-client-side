import React from 'react';
import Banner from '../components/Banner';
import BecomeAMember from '../components/BecomeAMember';
import UpComingArtifact from '../components/UpComingArtifact';


const HomePage = () => {
    return (
        <div>
            <Banner></Banner>
            <BecomeAMember></BecomeAMember>
            <UpComingArtifact></UpComingArtifact>
        </div>
    );
};

export default HomePage;