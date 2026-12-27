import { useEffect, createContext, useState } from 'react'

const AuthContext = createContext(null)
const API_URL = "http://127.0.0.1:8000"

const AuthProvider = ({children}) => {

    const [access_token, setaccesstoken] = useState(null)
    const [checking, setchecking] = useState(true)

    const refresh = async () => {
        try {
            const api = await fetch(`${API_URL}/auth/refresh`, {
                method: "POST",
                credentials: "include"
            })
            if (!api.ok) {
                setaccesstoken(null)
                return null
            }
            const data=await api.json()
            setaccesstoken(data.access_token)    //bug yaha bug hoga access token check krte time
            return data.access_token
        } catch {
            setaccesstoken(null)
            return null
        }
    }

    useEffect(() => {
        refresh().finally(() => { setchecking(false) })
    },[])

    const logout = async () => {
        try {
            await fetch(`${API_URL}/auth/logout`, {
                method: "POST",
                credentials: "include",
            })
        }catch{
            return null
        }finally{
            setaccesstoken(null)
        }
    }
    return (
        <AuthContext.Provider value={{logout,checking,access_token,setaccesstoken,refresh}}>
            {children}
        </AuthContext.Provider>
    )
}
export {AuthContext}
export default AuthProvider