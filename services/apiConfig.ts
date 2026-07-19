import axios from "axios";

export const proxy = axios.create({
  baseURL: "http://localhost:3000/api",
});
