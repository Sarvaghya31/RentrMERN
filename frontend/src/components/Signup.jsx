import React,{useState} from 'react'
import {Button,Input} from './index.js'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import {Link,useNavigate} from 'react-router-dom'
import toast from 'react-hot-toast'
import Select from './Select.jsx'

function Signup() {
  
    const [active,setActive]=useState('contractor')
      const ContractorClicked=()=>(setActive('contractor'))
      const AgentClicked=()=>(setActive('Agent'))
      const {register:registerData,handleSubmit:handleSubmitData}=useForm()
      
      const navigate=useNavigate();
      
      const [dataFormContractor,setDataformContractor]=useState({});
      
      const [dataFormAgent,setDataformAgent]=useState({})
    


  const submitContractor=async(data)=>{
    try{
      setDataformContractor(data);
      const baseURL = import.meta.env.DEV
  ? "/api" 
  : import.meta.env.VITE_API_BASE_URL; 
       try{
          const response=await axios.post(`${baseURL}/contractor/register`,dataFormContractor)
          console.log(response);

          if(response?.data?.success)
          {
            navigate('/login')
          }
          else
          {
            toast.error("Contractor Registration Failed")
          }
        }
        catch(err){
          toast.error(err.response?.data?.message || 'Something went Wrong')
        }
    }
    catch(error)
    {
     toast.error(error.response?.data?.message || 'Something went wrong!')
    }
  }


  const submitAgent=async(data)=>{
    try{
      setDataformAgent(data);
      const baseURL = import.meta.env.DEV
  ? "/api" 
  : import.meta.env.VITE_API_BASE_URL; 
      try{
          const response=await axios.post(`${baseURL}/agent/registerNGO`,dataFormAgent)
          console.log("Response of Register NGO",response)
          if(response?.data?.success)
          {
            navigate('/login')
          }
          else
          {
            toast.error("Agent Registration Failed")
          }
        }
        catch(err){
          toast.error(err.response?.data?.message || 'Something went Wrong')
        }
    }
    catch(error)
    {
     toast.error(error.response?.data?.message || 'Something went wrong!')
    } 
  }



  return (
    <div className='flex items-center justify-center w-full'>
        <div className='mx-auto w-full max-w-4xl bg-amber-200 rounded-xl border-amber-400/20'>
        <div className='flex gap-2 p-3'>
        <Button
        onClick={ContractorClicked}
        bgColor=''
        className={`${active==='contractor'?'bg-blue-600 text-white':"bg-blue-400 text-gray-400"} w-1/2`}
        >
            Contractor Register
        </Button>
        <Button
        onClick={AgentClicked}
        bgColor=''
        className={`${active==='agent'?'bg-blue-600 text-white':"bg-blue-400 text-gray-400"} w-1/2`}
        >
            Agent Register
        </Button>
        </div>
            {active==="contractor"?(
              <div className='w-full'>
            <form onSubmit={handleSubmitData(submitContractor)} className='mt-8 p-10'>
             <div className='space-y-5'>
              <Input
              label="Email:"
              placeholder="Enter your email"
              type="email"
              {
                ...registerData("email",{
                  required:true,
                  validate:{
                    matchPattern:(value)=> /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                    "Email address must be a valid address",
                  }
                })
              }
              />
              <Input
              label="Password:"
              type="password"
              placeholder="Enter your password"
              {...registerData("password",{
                required:true,
                minLength:{
                  value:8,
                  message:"Password must be 8 characters long"
                }
              })}
              />
              <Input
              label='phoneNumber'
              type="text"
              placeholder="Enter your Mobile Number"
              {...registerData("phoneNumber",{
                required:true,
                minLength: {
                value: 10,
                message: "Phone number must be 10 digits",
                },
                maxLength: {
                value: 10,
                message: "Phone number must be 10 digits"},
                pattern: {
                value: /^\d{10}$/,
                message: "Must be exactly 10 digits"}
              })}/>

              <Input
              label="fullName"
              type="text"
              placeholder="Enter your Full Name"
              {...registerData("fullName",{
                required:true,
              })}
              />
               <Select
                options={["Civil","Electrical","Software","Hardware"]}
                label="Field"
                className="mb-4"
                {...registerData("Field",{required:true})}/>
              

              <Button
              type="submit"
              className=''>
                Register
              </Button>
             </div>
            </form>
            </div>
            ):
            (
            <div className='w-full'>
            <form onSubmit={handleSubmitData(submitAgent)} className='mt-8 p-10'>
             <div className='space-y-5'>
              <Input
              label="Email:"
              placeholder="Enter your email"
              type="email"
              {
                ...registerData("email",{
                  required:true,
                  validate:{
                    matchPattern:(value)=> /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                    "Email address must be a valid address",
                  }
                })
              }
              />
              <Input
              label="Password:"
              type="password"
              placeholder="Enter your password"
              {...registerData("password",{
                required:true
              })}
              />
               <Input
              label="Name"
              type="text"
              placeholder="Enter your Name"
              {...registerData("Name",{
                required:true
              })}
              />
              <Input
              label='phoneNumber'
              type="text"
              placeholder="Enter your Mobile Number"
              {...registerData("contactNum",{
                required:true,
                minLength: {
                value: 10,
                message: "Phone number must be 10 digits",
                },
                maxLength: {
                value: 10,
                message: "Phone number must be 10 digits"},
                pattern: {
                value: /^\d{10}$/,
                message: "Must be exactly 10 digits"}
              })}
              />

              <Button
              type="submit"
              className=''>
                Register
              </Button>
             </div>
            </form>
            </div>
            )}
            <p className="mt-4 text-center text-sm text-gray-700">
  Already have an account{" "}
  <Link to="/login" className="text-blue-600 hover:underline font-medium">
    Login
  </Link>
</p>
        </div>
        </div>
  )
}

export default Signup