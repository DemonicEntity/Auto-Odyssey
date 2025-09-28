/* 
Creating a helper file for axios to manage HTTP requests in a centeralized manner 
so that we don't have to repeat the same code in multiple files (dont repeat headers everywhere). 
*/

// Importing axios library for the purpose of making HTTP requests.
import axios from "axios";

// Creating an instance of axios with some default configurations.
const API = axios.create({
    // Setting the base URL for all the HTTP requests made using this instance (backend base URL).
    baseURL: "http://localhost:5000/api"
});

/* 
Attaching an interceptor to the axios instance to include the authorization token (If found) in the headers of each request.
This is useful for authenticated routes where a token is required to access the resource.
The interceptor will be called before each request is sent.
The token is typically stored in local storage after a user logs in.
If the token is found, it will be added to the request headers.
If no token is found, the request will be sent without the authorization header.
*/
API.interceptors.request.use((req) => {
    const token = localStorage.getItem("token");

    // Case when token is found in the local storage.
    if (token) {

        // Adding the token to the Authorization header of the request.
        req.headers.Authorization = `Bearer ${token}`;
    }
    return req;
});

/* 
Attaching a response interceptor to handle cases like expired or invalid tokens.
If the backend returns a 401 Unauthorized, we clear the token and force the user back to login.
*/
API.interceptors.response.use(
    (res) => res, 
    (err) => {
        if (err.response && err.response.status === 401) {
            // Token invalid/expired → cleanup + redirect
            localStorage.removeItem("token");
            window.location.href = "/login"; 
        }
        return Promise.reject(err);
    }
);

// Exporting the configured axios instance for use in other parts of the application.
export default API;