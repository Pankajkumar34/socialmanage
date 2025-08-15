import axios from "axios"

const createAxios =()=>{
            const token = localStorage.getItem("token") || "";
            const authToken = token ? `Bearer ${token}` : "";

    const instance = axios.create({
        baseURL:"http://localhost:4000",
        headers:{
            Authorization:authToken
        }
    })
    return instance
}

export default createAxios