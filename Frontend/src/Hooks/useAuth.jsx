import {useNavigate, useLocation} from "react-router-dom"
const useAuth = () => {
    const navigate=useNavigate()
    const location=useLocation()

    return (path)=>{
        const onAuthPage=["/login","/signin"].includes(location.pathname.toLowerCase())
        navigate(path,{state:onAuthPage?null:{background:location}})
    }
}

export default useAuth