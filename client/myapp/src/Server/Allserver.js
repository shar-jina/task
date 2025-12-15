import commonAPI from "./Commonserver";
import SERVER_URL from "./serverurl";


export const registerAPI=async(reqbody)=>{
    return await commonAPI("POST",`${SERVER_URL}/register`,reqbody,)



}
export const loginAPI=async(reqbody)=>{
    return await commonAPI("POST",`${SERVER_URL}/login`,reqbody)



}
export const addblogAPI=async(request)=>{
    return await commonAPI("POST",`${SERVER_URL}/add`,request)



}
export const getblogAPI=async()=>{
    return await commonAPI("GET",`${SERVER_URL}/get`,{})



}