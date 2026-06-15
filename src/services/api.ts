import axios from "axios";

const API = axios.create({
  baseURL:
    process.env.NEXT_PUBLIC_API_BASE ||
    "http://localhost:8080/api",
});

/* REQUEST INTERCEPTOR */
API.interceptors.request.use((config) => {

  if (typeof window !== "undefined") {

    const token = localStorage.getItem("token");

    /* Skip token for login/register */
    const isAuthApi =
      config.url?.includes("/auth/login") ||
      config.url?.includes("/auth/register");

    if (token && !isAuthApi) {

      config.headers.Authorization =
        `Bearer ${token}`;
    }
  }

  return config;
});


/* RESPONSE INTERCEPTOR */
API.interceptors.response.use(

  (response) => response,

  (error) => {

    if (
      error.response &&
      error.response.status === 401
    ) {

      console.log("JWT Expired → Logging out");

      localStorage.removeItem("token");

      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export const API_BASE =
  API.defaults.baseURL as string;

export default API;