import React, { Suspense } from 'react';
import Banner from '../components/Banner';
import BecomeAMember from '../components/BecomeAMember';
import UpComingArtifact from '../components/UpComingArtifact';
import FeaturedArt from '../components/FeaturedArt';


const HomePage = () => {
    const artifactsPromise = fetch('http://localhost:3000/artifacts?featured=true').then(res => res.json())
    return (
        <div>
            <Banner></Banner>
            <Suspense>
                 <FeaturedArt artifactsPromise={artifactsPromise}></FeaturedArt>
            </Suspense>
            <BecomeAMember></BecomeAMember>
            <UpComingArtifact></UpComingArtifact>
        </div>
    );
};

export default HomePage;