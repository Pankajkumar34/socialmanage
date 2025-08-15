import { Route, Routes } from "react-router-dom"
import Login from "../pages/auth/login"
import Home from "../pages/home"

const AppRoutes=()=>{
    return(
     <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
     </Routes>
    )
}

export default AppRoutes