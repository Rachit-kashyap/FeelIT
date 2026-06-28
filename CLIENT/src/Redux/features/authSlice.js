import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
    name:"auth",
    initialState:{
        isLogin:false,
        user:null
    },
    reducers:{
        reduxLogin:((state,action)=>{
            state.isLogin = true,
            state.user = action.payload
        }),
           reduxLogout:((state,action)=>{
            state.isLogin = false,
            state.user = null
        })
    }
})

export const {reduxLogin,reduxLogout} = authSlice.actions;
export default authSlice.reducer;