import axios from "axios";

// const URL_BACKEND = "http://localhost:8080/api/v1/user"


const createUserAPI = (fullName, email, password, phone) => {

    const URL_BACKEND = "http://localhost:8080/api/v1/user"
    const data = {
      fullName: fullName,
      email: email,
      password: password,
      phone: phone
    };
    return axios.post(URL_BACKEND, data);
}
const updateUserAPI = (id,fullName,phone) => {
    const URL_BACKEND = "http://localhost:8080/api/v1/user"
    const data = {id,fullName,phone}
    return axios.put(URL_BACKEND, data);
    }

export {
    createUserAPI,
    updateUserAPI
} 