import axios from "axios"
import createAxios from "../utils/axios.config"
import { useEffect } from "react"
import PlatformDashboard from "../components/platformDashboard"
const Home = () => {
    const axiosInstance=createAxios()
    const handleLogin = () => {
        const authToken = localStorage.getItem("token")
        const authParamas = new URLSearchParams({
            response_type: "code",
            client_id: import.meta.env.VITE_LINKEDIN_CLIENT_ID,
            redirect_uri: "http://localhost:4000/api/auth/linkedin/callback",
            scope: "openid email profile",
            state: authToken
        })

        window.location.href = `https://www.linkedin.com/oauth/v2/authorization?${authParamas}`
    }


const getplatfor =async()=>{
    try {
        const fectdata = await axiosInstance.get("/api/getplatform")
        console.log(fectdata,"fectdata==>")
    } catch (error) {
        console.log(error)
    }
}
useEffect(()=>{
getplatfor()
},[])
    return (
      <>
        <button onClick={handleLogin}>Login With Likedin</button>
        <PlatformDashboard/>
      </>
    )
}

export default Home