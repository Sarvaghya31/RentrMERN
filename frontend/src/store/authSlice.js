import {createSlice} from "@reduxjs/toolkit"

const initialState = {
    status:false,
    loginData:null,
    isAgent:false,
    isContractor:false
}

const authSlice = createSlice({
    name:"auth",
    initialState,
    reducers:{
        logout:(state)=>{
            state.status = false;
            state.loginData = null;
            state.isAgent=false;
            state.isContractor=false;
        },
        AgentLogin:(state,action)=>{
            state.isAgent=true;
            state.status=true;
            state.loginData =action.payload;
        },
        ContractorLogin:(state,action)=>{
            state.isContractor=true;
            state.status=true;
            state.loginData=action.payload;
        }
    }
})

export const {AgentLogin,logout,ContractorLogin} = authSlice.actions;

export default authSlice.reducer;

