import { useContext, useEffect } from "react"
import SkillCard from "../components/SkillCard"
import { AuthContext } from "../context/AuthContext"
import { useNavigate } from "react-router-dom";
let Dashboard=()=>{
    const{isLoggedIn}=useContext(AuthContext);
    const navigate=useNavigate();
    useEffect(()=>{
        if(!isLoggedIn){
            navigate("/Login")
        }
    },[isLoggedIn]);
    const skills=[
        {name:"React",level:"Beginner",description:"React is a JavaScript library for building UI components",progress:30,next:["JSX","Props","Hooks"]},
        {name:"JavaScript",level:"Intermediate",description:"JavaScript is a programming language ",progress:65,next:["Closures","Promises","asyc-await"]},
        {name:"HTML & CSS",level:"Advanced",description:"HTML is used for building structure of web pages and CSS is used to style them",progress:88,next:["Flexbox","Grid","Responsive Units"]}
    ]
    return(
        <>
        <div className="dashboard-container">
            <h1 className="d-title">Dashboard</h1>
            <div className="skill-container">
            {skills.map((skill,index)=>(
                <SkillCard key={index}
                skill={skill}/>
            ))}</div>
        </div>
        </>
    )
}
export default Dashboard;