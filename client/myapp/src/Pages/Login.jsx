import React, { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { loginAPI } from '../Server/Allserver'




function Login() {
        const [userdata,setuserdata]=useState({email:"",password:""})
        const navigate=useNavigate()
          const handlelogin=async()=>{
        if(userdata.email && userdata.password){
            try{
                const result=await loginAPI(userdata)
                console.log(result);
                
                if(result.status==200){
                    sessionStorage.setItem("user",JSON.stringify(result.data.user))
                    sessionStorage.setItem("token",result.data.token)
                    navigate('/blog')
                    
                }
                else{
                    if(result.status==404){
                        toast.warning(result.response.data)
                        setuserdata({name:"",email:"",password:""})



                    }
                }
                

            }
            catch(err){
                console.log(err);
                

            }

        }
        else{
            toast.warning("enter the email and password")
        }

    }

  return (
        <div style={{minHeight:'100vh'}} className='d-flex align-items-center justify-content-center'>
        <div className=' p-5 border border-2 shadow rounded text-center'>
            <h5 className='text-primary text-center'>Login here</h5>
            
            <div className=' mt-2'>
                <input className='rounded p-2' type="email" placeholder='email'onChange={(e)=>setuserdata({...userdata,email:e.target.value})} />
            </div>
            <div className='mt-2'>
                <input className='rounded p-2' type="password" placeholder='passsword' onChange={(e)=>setuserdata({...userdata,password:e.target.value})} />
            </div>
              <div className='mt-2'>
                <button onClick={handlelogin} className='btn rounded p-2 btn-primary '>Login</button>
            </div>

            <div>
                <p className='mt-3'>have no account?<Link to={'/'}> Register</Link></p>
            </div>
        

        </div>

    </div>
  )
}

export default Login