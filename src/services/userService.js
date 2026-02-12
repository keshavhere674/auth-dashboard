import axios from "axios";

const USERS_API = import.meta.env.VITE_USERS_API;


export const fetchUsers = async () => {
  try {
    const response = await axios.get(USERS_API);
    return response.data;
  } catch (error) {
    throw "Failed to fetch users. Please try again.";
  }
};
