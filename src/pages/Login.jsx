
import {useContext, useState } from "react";
import { useForm } from "react-hook-form"
import'./Login.css'
import {AuthContext} from"../context/AuthContext"
import { Link, useNavigate } from "react-router-dom";
let Login=()=>{
  const{login}=useContext(AuthContext);
  const navigate=useNavigate();

  const[submittedData,setSubmittedData]=useState(null)
  const[showPassword,setShowPassword]=useState(false)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm()

  function onSubmit(data){
    // console.log(data);
    // setSubmittedData(data)
    login();
    navigate("/Dashboard")
  }
   
  
  return(
    <>
    <div className="parent">
    <div className="main">
    <h2>Login form</h2>
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label>Enter your Email:</label>
        <input type="email" 
        {...register("mail", { required: "email required"})} />
        {errors.mail&& <span>{errors.mail.message}</span>}
      </div>
      
      <div>
        <label>Enter your password:</label>
        <div className="password">
        <input type={showPassword?"text":"password"} {...register("myPassword", { required: "Password required", minLength:{value:6, message:"Minimum length is 6"},maxLength:{value:12,message:"Maximum length is 12"} })} /><span><button type="button" onClick={()=>{setShowPassword(!showPassword)}}>{showPassword?"Hide":"Show"}</button></span></div>
        {errors.myPassword && <span>{errors.myPassword.message}</span>}
      </div>
    
      <input type="submit" value="Login" />
    </form>
    <p>New user?<Link to="/register">Register here</Link></p>
    </div>
    
    </div>
    </>
  )
}
export default Login;