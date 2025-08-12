import { ourAxios } from "./Helper";

export const signUp=(user)=>{
    return ourAxios.post('/api/v1/auth/register', user)
    .then((resp)=> resp.data)
}


export const login=(loginDetails)=>{
    return ourAxios.post('/api/v1/auth/login', loginDetails)
    .then((resp)=> resp.data)
}


