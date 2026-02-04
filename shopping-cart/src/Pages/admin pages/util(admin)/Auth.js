let isAuthorized2=()=>{
    return localStorage.getItem("token2")!==null;
}
export default isAuthorized2