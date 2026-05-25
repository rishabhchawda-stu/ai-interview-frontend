import axios from "axios";

const API = axios.create({

  baseURL:
  "https://ai-interview-backend-dy9c.onrender.com/api"

});

export default API;