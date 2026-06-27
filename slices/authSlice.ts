import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
    initialState: {
        isAuthenticated: false,
        user: null,
        token: null,
        loading: false,
        error: null,

    },
    name: 'auth',
    reducers: {
        setUser: (state, action) =>{
            state.user = action.payload;
        }
    },
    extraReducers: (builder) => {

    }
})


export const { setUser } = authSlice.actions
export default authSlice.reducer;
