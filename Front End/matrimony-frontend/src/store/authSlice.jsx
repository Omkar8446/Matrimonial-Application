import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    isAuthenticated: false,
    userId: null,
    username: null,
    role: null
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        loginSuccess: (state, action) => {
            state.isAuthenticated = true;
            state.userId = action.payload.userId;
            state.username = action.payload.username;
            state.role = action.payload.role;
        },
        logout: (state) => {
            state.isAuthenticated = false;
            state.userId = null;
            state.username = null;
            state.role = null;
            localStorage.removeItem("token");
        }
    }

})

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;