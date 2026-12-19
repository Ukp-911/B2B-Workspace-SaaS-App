import "./Authmodal.css"
import { useNavigate,useLocation } from "react-router-dom"
import { useEffect } from 'react'
const AuthModal = ({ children }) => {
    const navigate = useNavigate()
    const location=useLocation()
    const background=location.state?.background
    const close = () => {
        navigate(background,{replace:true})
    }
    useEffect(() => {
        document.body.style.overflow = "hidden"
        return () => {
            document.body.style.overflow = ""
        }
    }, [])
    return (
        <div className="auth-modal-backdrop" onClick={close}>
            <button type="button" className="auth-modal-close" onClick={close} aria-label="Close">×</button>
            <div className="auth-modal-content" onClick={(e) => e.stopPropagation()}>
                {children}
            </div>
        </div>
    )
}

export default AuthModal
