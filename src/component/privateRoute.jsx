import { Navigate } from "react-router-dom";
import React from "react";

function privateRoute({children}){

    const token = localStorage.getItem('token');
    return token ?children:<Navigate to="/"/>;

}

export default privateRoute;