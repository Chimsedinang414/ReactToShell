import axios from "axios";

const URL_BACKEND = "http://localhost:8080/api/v1/user";

const instance = axios.create({
    baseURL: URL_BACKEND,
});

instance.interceptors.request.use(function (config) {
    return config;
});

// Add a request interceptor
instance.interceptors.request.use(
  function (config) {
    // Do something before the request is sent
    return config;
  },
  function (error) {
    // Do something with the request error
    return Promise.reject(error);
  },
);

// Add a response interceptor
instance.interceptors.response.use(
  function (response) {
    // Any status code that lies within the range of 2xx causes this function to trigger
    // Do something with response data
    console.log("Check response:", response);
    if(response.data && response.data.data) return response.data;
    return response;
  },
  function (error) {
    // Any status codes that fall outside the range of 2xx cause this function to trigger
    // Do something with response error
    return Promise.reject(error);
  },
);
export default instance;