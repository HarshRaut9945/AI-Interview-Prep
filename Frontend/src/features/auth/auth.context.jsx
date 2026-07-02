import { createContext, useEffect, useState } from "react";
import { getMe } from './services/auth.api'

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        const getAndSetUser = async () => {
            setLoading(true)
            try {
                const data = await getMe()
                setUser(data.user)
            } catch (err) {
                console.error(err)
            } finally {
                setLoading(false)
            }
        }

         getAndSetUser()
    }, [])

    return (
        <AuthContext.Provider value={{ user, setUser, loading, setLoading }}>
            {children}
        </AuthContext.Provider>
    )
}
