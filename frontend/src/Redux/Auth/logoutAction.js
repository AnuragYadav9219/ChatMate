import { LOGOUT } from "./auth.actionType";

export const logoutAction = () => (dispatch) => {
    localStorage.removeItem("jwt"); 
    dispatch({ type: LOGOUT });
    console.log("Logout Successful")
};
