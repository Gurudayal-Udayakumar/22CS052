import axios from "axios";

const BASE_URL = "http://20.244.56.144/evaluation-service";

export async function registerUser() {
  // Only call once to get clientID and clientSecret
  const res = await axios.post(`${BASE_URL}/register`, {
    email: "gurudayaluday2003@gmail.com",
    name: "Gurudayal",
    mobileNo: "8825982567",
    githubUsername: "Gurudayal-Udayakumar",
    rollNo: "22CS052",
    accessCode: "rBPfSS"
  });
  return res.data;
}

export async function getAuthToken(clientID, clientSecret) {
  const res = await axios.post(`${BASE_URL}/auth`, {
    email: "gurudayaluday2003@gmail.com",
    name: "gurudayal",
    rollNo: "22cs052",
    accessCode: "rBPfSS",
    clientID: "ce784abd-a834-47f7-b1ea-456c0842e609",
    clientSecret: "upUDUpKYHvAHavtE"
});
  localStorage.setItem("authToken", res.data.access_token);
  return res.data.access_token;
}
