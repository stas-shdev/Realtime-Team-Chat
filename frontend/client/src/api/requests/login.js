import api from "../API";

const login = (username,password) => {
  api.post("/account/login",{username: username, password: password})
}
export default login