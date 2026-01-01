import React,{useEffect,useState} from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

export default function Protected({children,authentication=true}) {
  const navigate = useNavigate()
  const [loader,setLoader] = useState(true)
  const AgentauthStatus = useSelector(state=> state.auth.isAgent)
  const ContractorauthStatus = useSelector(state=> state.auth.isContractor)
  const Status = useSelector(state=> state.auth.status)
  useEffect(()=>{
    if(authentication && Status !== authentication){
      navigate("/login")}
      else if(!authentication && Status!==authentication){
        if(AgentauthStatus)
         {navigate("/agent")}
        else{
          navigate("/contractor")
        }
      }
      setLoader(false)
    }
  ,[Status,navigate,authentication])
  return loader ? <h1>Loading ...</h1> : <>{children} </>
}