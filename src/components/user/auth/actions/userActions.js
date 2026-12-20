/* import axios from "axios";
import { sessionService } from "redux-react-session";

export const loginUser = (credentials, location, errors) => {
    return () => {
        axios.post('https://user-server-nzts.onrender.com/user/signup',
            credentials,
            {
                headers: {
                    "Content-Type": "application/json"
                }
            }
        ).then((respose) => {
            const {data} = respose;

            if (data.status === "Failed") {
                const {message} = data;
                    
                if (message.includes("credentials")) {
                        errors("email", message);
                        errors("password", message);
                    } else if (message.includes("password")) {
                        errors("password", message);
                    }
                } else if (data.status === "Success") {
                    const userData = data.data[0];

                    const token = userData._id;

                    sessionService.saveSession(token).then(() => {
                        sessionService.saveUser(userData).then(() =>{
                            location("/");
                        }).catch(err => console.error(err));
                    }).catch(err => console.error(err));
                }
        }).catch(err => {
            console.error(err);
        });
    }
};

export const signupUser = (credentials, location, errors) => {
    return (dispatch) => {
        axios.post('https://user-server-nzts.onrender.com/user/login',
            credentials,
            {
                headers: {
                    "Content-Type": "application/json"
                }
            }
        ).then((respose) => {
            const {data} = respose;

            if (data.status === "Failed") {
                const {message} = data;

                if (message.includes("firstname")) {
                    errors("firstname", message);
                } else if (message.includes("lastname")) {
                    errors("lastname", message);
                } else if (message.includes("email")) {
                    errors("email", message);
                } else if (message.includes("password")) {
                    errors("password", message);
                } else if (message.includes("phone")) {
                    errors("phone", message);
                } else if (message.includes("gender")) {
                    errors("gender", message);
                } else if (message.includes("dob")) {
                    errors("dob", message);
                }
            } else if (data.status === "Success") {
                const {email, password} = credentials;

                dispatch(
                    loginUser({email, password}, location, errors)
                );
            }
        }).catch(err => console.error(err))
    }
};

export const logoutUser = () => {
    return () => {
        sessionService.deleteSession();
        sessionService.deleteUser();
        window.location('/');
    }
}; */