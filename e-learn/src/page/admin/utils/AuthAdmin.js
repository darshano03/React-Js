let isAuthorized=()=>{
    return localStorage.getItem("token1")!==null;
}
export default isAuthorized