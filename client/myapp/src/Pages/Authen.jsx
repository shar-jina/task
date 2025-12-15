import React, { useState } from 'react'
import { registerAPI } from '../Server/Allserver'
import { toast } from 'react-toastify'
import { Link, useNavigate } from 'react-router-dom'




function Authen() {

        const [userdata,setuserdata]=useState({name:"",email:"",password:""})
        console.log(userdata);
        const navigate=useNavigate()
        
         const handleregister=async()=>{
        const{name,email,password}=userdata
        if(name && email && password){
              try{

            const result= await registerAPI(userdata)
            if(result.status==200){
                toast.success(`welcome ${result.data.name}... please login to explore our site`)
                navigate('/login')
                setuserdata({name:"",email:"",password:""})
            }
            else{
                if(result.status==406){
                    toast.error(result.response.data)
                    setuserdata({name:"",email:"",password:""})


                }
            }
            
        }
        catch(err){
            console.log(err);
            
        }

        }
        else{
            toast.warning("fill the form completely")

        }
      
    }

  return (
    <div style={{minHeight:'100vh'}} className='d-flex align-items-center justify-content-center'>
        <div className=' p-5 border border-2 shadow rounded text-center'>
            <h5 className='text-primary text-center'>Register here</h5>
            <div className='mt-2'>
                <input className='rounded p-2' type="text" placeholder='Name' onChange={(e)=>setuserdata({...userdata,name:e.target.value})} />
            </div>
            <div className=' mt-2'>
                <input className='rounded p-2' type="email" placeholder='email'onChange={(e)=>setuserdata({...userdata,email:e.target.value})} />
            </div>
            <div className='mt-2'>
                <input className='rounded p-2' type="password" placeholder='passsword' onChange={(e)=>setuserdata({...userdata,password:e.target.value})} />
            </div>
              <div className='mt-2'>
                <button onClick={handleregister} className='btn rounded p-2 btn-primary '>Register</button>
            </div>

            <p className='mt-3'>Already have an account?<Link to={'/login'}> Login</Link></p>
        

        </div>

    </div>
  )
}

export default Authen