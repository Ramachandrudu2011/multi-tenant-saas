import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5000/api",
});

api.interceptors.request.use(
    (config) => {

        const token = localStorage.getItem("token");

        console.log("========== API INTERCEPTOR ==========");
        console.log("REQUEST:", config.method?.toUpperCase(), config.url);
        console.log("TOKEN EXISTS:", !!token);

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        console.log(
            "AUTHORIZATION:",
            config.headers.Authorization
        );

        return config;
    },

    (error) => {
        return Promise.reject(error);
    }
);

export default api;