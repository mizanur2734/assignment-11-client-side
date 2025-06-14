import React, { use } from 'react';
import FeaturedCard from './FeaturedCard';

const FeaturedArt = ({artifactsPromise}) => {
    const artifacts = use(artifactsPromise)
    return (
        <div>
            <div className='mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                {
                    artifacts.map(artifact => <FeaturedCard key={artifact._id} artifact={artifact}></FeaturedCard>)
                }
            </div>
        </div>
    );
};

export default FeaturedArt;