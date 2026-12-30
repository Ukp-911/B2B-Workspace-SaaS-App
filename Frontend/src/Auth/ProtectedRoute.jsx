import { useContext } from "react"
import {AuthContext} from "./AuthProvider"
import Loading from "../Components/Loading.jsx"
import {  Navigate,useLocation } from "react-router-dom"

const ProtectedRoute = ({children}) => {

    const location=useLocation()
    const {access_token,checking}=useContext(AuthContext)

    if(checking){
        return <Loading/>
    }else if(!access_token){
        return <Navigate to={"/login"} state={{from:location}} replace/>
    }
    
    return (
        <>
            {children}
        </>
    )
}
export default ProtectedRoute