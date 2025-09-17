import  axios  from "axios";


const api = axios.create ({
    baseURL: 'https://localhost:7132/',
    timeout: 5000,
    
})


export default api