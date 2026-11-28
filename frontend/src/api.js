import axios from 'axios'
const configured = import.meta.env.VITE_API_URL?.trim()
const API = axios.create({baseURL:configured || (import.meta.env.DEV ? 'http://localhost:5000' : undefined),timeout:15000})
API.interceptors.request.use(config=>{
 if(!configured && import.meta.env.PROD) throw new Error('VITE_API_URL is not configured for this deployment')
 return config
})
export default API
