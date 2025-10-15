import axios from "axios";


const axiosClient = axios.create({
     baseURL:"http://localhost:9095/api/",
     headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
});

axiosClient.interceptors.request.use((config) =>{
    const token = localStorage.getItem("token");
    if(token && !config.url.includes("/auth/login")){
        config.headers.Authorization=`Bearer ${token}`;
    }
    return config;
});

export default axiosClient;