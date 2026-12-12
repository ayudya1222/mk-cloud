import axios from "axios";

const api = axios.create({
  baseURL: "https://mk-cloud-ayudya.up.railway.app"
});

export default api;
