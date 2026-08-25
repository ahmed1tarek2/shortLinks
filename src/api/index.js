// axiosInstance.js
import axios from "axios";

export const AxiosInstance = axios.create({
  baseURL: "/shorten-api", 
});
