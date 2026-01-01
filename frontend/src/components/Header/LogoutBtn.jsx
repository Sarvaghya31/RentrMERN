import React,{useState} from 'react'
import { useDispatch,useSelector } from 'react-redux'
import { logout} from '../../store/authSlice'
import axiosClientAgent from '../interceptors/axiosClientAgent';
import axiosClientContractor from '../interceptors/axiosClientContractor';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

function LogoutBtn() {
    const dispatch=useDispatch();
    const navigate=useNavigate()
    const ContractorLogin=useSelector((state)=>state.auth.isContractor)
    const AgentLogin=useSelector((state)=>state.auth.isAgent)
    const logoutHandler = async () => {
    try{
      let response;
    if(ContractorLogin)
    {
      response=await axiosClientContractor.get('/contractor/logout');
    }
    else if(AgentLogin)
    {
      response=await axiosClientAgent.get('/agent/logout');
    }
    if(response.status===200)
    {
      dispatch(logout());
      toast.success("Logged Out Successfully")
      navigate('/')
    }
    }
    catch(error)
    { console.log(error)
      toast.error(error.response?.data?.message || "Something went wrong")
    }
    }
  return (
    <div>
      <button onClick={logoutHandler} className='inline-block px-6 py-2 duration-200 hover:bg-blue-100 rounded-full'>LogOut</button>
    </div>
  )
}

export default LogoutBtn