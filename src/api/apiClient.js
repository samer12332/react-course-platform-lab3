import axios from "axios";

const apiClient = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com",
});

//Request interceptor
apiClient.interceptors.request.use(
    (config) => {
        console.log("Request sent to:", config.url);
        return config;
    },
    (error) => {
        return Promise.reject(error);
    },
);

//Response Interceptor
apiClient.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        console.error("API Error:", error);
        return Promise.reject(error);
    },
);

export default apiClient;
