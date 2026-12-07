import axios from "axios";

const api = axios.create({
  baseURL: "http://172.19.139.88:3000"
});

export default api;
