import api from "../API";

const registration = (username,password) => {
  api.post("/account/registration",{username: username, password: password})
}
export default registration