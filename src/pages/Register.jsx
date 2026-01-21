
import {useState } from "react";
import { useForm } from "react-hook-form"
import'./Register.css'
import { Link, useNavigate } from "react-router-dom";

let Register=()=>{
  let[submittedData,setSubmittedData]=useState(null)
  let[showPassword,setShowpassword]=useState(false)
  const navigate=useNavigate();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm()
  
  const password=watch("myPassword")
  function onSubmit(data){
    console.log("Form Data:", data);
    navigate("/login");
  }
   
  
  return(
    <>
    <div className="parent">
    <div className="main">
    <h2>Registration form</h2>
    <form onSubmit={handleSubmit(onSubmit)}>
      
      <div>
        <label>Enter your Full Name:</label>
        <input type="text" 
        {...register("name", { required: "Name required"})} />
        {errors.name&& <span>{errors.name.message}</span>}
      </div>

      <div>
        <label>Enter your Email:</label>
        <input type="email" 
        {...register("mail", { required: "email required"})} />
        {errors.mail&& <span>{errors.mail.message}</span>}
      </div>

      
        
      <div>
        <label>Enter your Phone Number:</label>
        <input type="tel" {...register("phone", { required: "Phone number is required",pattern:{
          value:/^[0-9]{10}$/,message:"Phone number must be 10 digits"} })} />
        {errors.phone && <span>{errors.phone.message}</span>}
      </div>
      
      <div>
        <label>Select your Gender:</label>
        <input type="radio" value="Male"
        {...register("gender", { required: "Gender is required"})} />Male
        <input type="radio" value="Female"
        {...register("gender", { required: "Gender is required"})} />Female
         <input type="radio" value="Others"
        {...register("gender", { required: "Gender is required"})} />Others <br/>
        {errors.gender&& <span>{errors.gender.message}</span>}
      </div>

      <div>
        <label>Enter your password:</label>
        <input type={showPassword?"text":"password"} {...register("myPassword", { required: "Password required", minLength:{value:6, message:"Minimum length is 6"},maxLength:{value:12,message:"Maximum length is 12"} })} /><span><button type="button" onClick={()=>{setShowpassword(!showPassword)}}>{showPassword?"Hide":"Show"}</button></span>
        {errors.myPassword && <span>{errors.myPassword.message}</span>}
      </div>

      <div>
        <label>Confirm password:</label>
        <input type="password" {...register("confirmPassword", { required: "Confirm Password is required",validate:(value)=>value===password || "Password do not match" })} />
        {errors.confirmPassword && <span>{errors.confirmPassword.message}</span>}
      </div> 


    <input type="submit" value="Submit" />
    <p>Already have an account?<Link to="/Login">Login</Link></p>
    </form>
    </div>
    </div>
    
    </>
  )
}
export default Register;