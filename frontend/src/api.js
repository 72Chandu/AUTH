import axios from "axios";
// const api=axios.create({
//     baseURL:'http://localhost:3000/api/auth'
// })
const api = axios.create({
  baseURL: "http://localhost:3000/api/auth", // proxy from vite.config.js
  withCredentials: true, // needed for cookies
});
export const googleAuth=(code)=>api.get(`/google?code=${code}`)