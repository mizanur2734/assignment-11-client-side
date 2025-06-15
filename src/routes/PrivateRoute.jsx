import React, { use} from 'react';
import { AuthContext } from '../context/AuthContext';
import { Navigate } from 'react-router';
import { useLocation } from 'react-router';

const PrivateRoute = ({children}) => {
    const {user} = use(AuthContext)
    const location = useLocation()
    // console.log(location.pathname)

    if(!user){
       return <Navigate to='/signIn' state={location.pathname}></Navigate>
    }
    return children
};

export default PrivateRoute;