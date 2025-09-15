import  axios  from "axios";


const api = axios.create ({
    baseURL: 'http://localhost:5069/',
    timeout: 5000,
    
})


export default api