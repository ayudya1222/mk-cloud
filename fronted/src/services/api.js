import axios from "axios";

const api = axios.create({
  baseURL: "https://artistic-sparkle-production.up.railway.app"
});

export default api;
