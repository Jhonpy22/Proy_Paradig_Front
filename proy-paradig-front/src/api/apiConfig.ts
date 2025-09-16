import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:5069/",
  timeout: 5000,
});
