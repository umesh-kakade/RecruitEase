import { createContext, useContext, useState} from 'react';
import api from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(() => {

        const savedUser = localStorage.getItem("user");
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const login = async (email, password) => {
        try {
            const response = await api.post("/auth/login", {
                email,
                password
            });

            const data = response.data;

            localStorage.setItem("token", data.token);

            const userData = {
                name: data.name,
                email: data.email,
                role: data.role
            };

            localStorage.setItem("user", JSON.stringify(userData));

            setUser(userData);

            return userData;

        } catch (error) {
            console.error("LOGIN ERROR:", error);
            console.error("ERROR MESSAGE:", error.message);
            console.error("ERROR RESPONSE:", error.response?.data);
            console.error("HTTP STATUS:", error.response?.status);

            throw error;
        }
    };

    const register = async (name, email, password) => {

        const response = await api.post("/auth/register", {
            name,
            email,
            password
        });

        const data = response.data;

        localStorage.setItem("token", data.token);

        const userData = {
            name: data.name,
            email: data.email,
            role: data.role
        };

        localStorage.setItem("user", JSON.stringify(userData));

        setUser(userData);

        return userData;
    };

    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{ user, login, register, logout}}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);