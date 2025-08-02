import axios from "axios";

const BASE_URL = "http://20.244.56.144";

const credentials = {
  email: "gurudayaluday2003@gmail.com",
  name: "gurudayal",
  rollNo: "22cs052",
  accessCode: "rBPfSS",
  clientID: "ce784abd-a834-47f7-b1ea-456c0842e609",
  clientSecret: "upUDUpKYHvAHavtE",
};

export async function getAuthToken() {
  try {
    const res = await axios.post(`${BASE_URL}/evaluation-service/auth`, credentials);
    localStorage.setItem("authToken", res.data.access_token);
    console.log("Auth token received");
    return res.data.access_token;
  } catch (err) {
    console.error("Auth failed:", err.message);
  }
}

export async function log({ level, source, message }) {
  const token = localStorage.getItem("authToken");
  if (!token) {
    console.warn("No auth token found. Please authenticate first.");
    return;
  }

  try {
    const res = await axios.post(`${BASE_URL}/log`, {
      level,
      source,
      message,
    }, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    console.log("Log sent:", { level, source, message });
    return res.data;
  } catch (err) {
    console.error("Failed to send log:", err.message);
  }
}
