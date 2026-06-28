import axios from "axios";

const apiUrl = import.meta.env.VITE_BACKEND_URL;

export const registerUser = async (formdata) => {
  try {
    const res = await axios.post(
      `${apiUrl}/user/auth/register`,
      formdata,
      {withCredentials: true,}
    );

    return res;
    

  } catch (error) {
    console.log("Register Error:", error.response?.data || error.message);
    throw error;
  }
};


export const loginUser = async (formdata) => {
  try {
    const res = await axios.post(
      `${apiUrl}/user/auth/login`,
      formdata,
      {withCredentials: true,}
    );

    return res;
    

  } catch (error) {
    console.log("Login Error:", error.response?.data || error.message);
    throw error;
  }
};


export const getMe = async () => {
  try {
    const res = await axios.get(
      `${apiUrl}/user/profile`,
      {withCredentials: true,}
    );

    return res;
    

  } catch (error) {
    console.log("Get User Error:", error.response?.data || error.message);
    throw error;
  }
};