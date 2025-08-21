import axios from "axios";

// Login
export const login = (email, password) => async (dispatch) => {
  try {
    dispatch({ type: "loginRequest" });

    const { data } = await axios.post(
      "/api/auth/login",
      { email, password },
      { headers: { "Content-Type": "application/json" },withCredentials: true }
    );

    dispatch({ type: "loginSuccess", payload: data.user });
    localStorage.setItem('token', data.token);
    localStorage.setItem('user-info', JSON.stringify(data.user));
  } catch (error) {
    dispatch({
      type: "loginFailure",
      payload: error.response?.data?.message || "Login failed",
    });
  }
};

// Register
export const register = (name, email, password, confirmPassword) => async (dispatch) => {
  try {
    dispatch({ type: "registerRequest" });

    const { data } = await axios.post(
      "/api/auth/register",
      { name, email, password, confirmPassword }, // ✅ send confirmPassword
      { headers: { "Content-Type": "application/json" } }
    );

    dispatch({ type: "registerSuccess", payload: data.user });
  } catch (error) {
    dispatch({
      type: "registerFailure",
      payload: error.response?.data?.message || "Registration failed",
    });
  }
};

// Google Login
export const googleLogin = (code) => async (dispatch) => {
  try {
    const res = await axios.get(`/api/auth/google?code=${code}`);
    dispatch({
      type: 'googleLoginSuccess',
      payload: res.data, // contains token, user
    });
    localStorage.setItem('token', res.data.token);
    
    localStorage.setItem('user-info', JSON.stringify(res.data.user));
  } catch (err) {
    dispatch({
      type: 'googleLoginFailure',
      payload: err.response?.data?.message || 'Google login failed',
    });
  }
};

// Load User (persist session)

export const loadUser = () => async (dispatch) => {
  try {
    dispatch({ type: "loadUserRequest" });

    const { data } = await axios.get("/api/v1/me");

    dispatch({ type: "loadUserSuccess", payload: data.user });
  } catch (error) {
    dispatch({
      type: "loadUserFailure",
      payload: error.response?.data?.message || "Failed to load user",
    });
  }
};

// Logout
export const logout = () => async (dispatch) => {
  try {
    await axios.get("/api/auth/logout");
    dispatch({ type: "logoutSuccess" });
  } catch (error) {
    dispatch({
      type: "logoutFailure",
      payload: error.response?.data?.message || "Logout failed",
    });
  }
};
