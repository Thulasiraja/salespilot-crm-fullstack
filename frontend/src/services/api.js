import axios from "axios";

const API = axios.create({
  baseURL: "https://salespilot-crm-fullstack-6.onrender.com",
});

export default API;