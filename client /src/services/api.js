import { server_URL } from '../App.jsx';
import axios from 'axios';
import { setUserData } from '../redux/userSlice.js';


export const getCurrentUser = async (dispatch) => {
    try {
        const result = await axios.get(server_URL + "/api/user/currentuser", { withCredentials: true });
        dispatch(setUserData(result.data));
        // return result.data;
    } catch (error) {
        console.error("Error fetching current user:", error);
    }
}