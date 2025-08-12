// isLoggedIn - if token is in local storage

 export const isLoggedIn=()=>{
     let data = localStorage.getItem("data");
     if(data==null){
         return false;
     }
     else{
         return true;
     }
 }

//doLogin -> set data to local storage

//next ek callback function hai , jo hm login ya logout ke bad call kar sakte hain suvidhanusaaar

export const doLogin=(data,next)=>{
     localStorage.setItem("data", JSON.stringify(data));
     next();
}


//doLogout - remove from local storage

export const doLogout=(next)=>{
    localStorage.removeItem("data");
    next();
}


//getCurrentUser - 

export const getCurrentUserDetails=()=>{
    if(isLoggedIn()){
        return JSON.parse(localStorage.getItem("data"))?.user;
    }
    else{
        return undefined;
    }
}

export const getToken=()=>{
    if(isLoggedIn()){
        return JSON.parse(localStorage.getItem("data"))?.token;
    }
    else{
        return undefined;
    }

}