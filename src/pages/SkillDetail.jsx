import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Navigate, useNavigate } from "react-router-dom";
import'./../App.css';

let SkillDetail=()=>{
    const {selectedSkill}=useContext(AuthContext);
    const navigate=useNavigate();
    if(!selectedSkill){
        return<p>No selected skill</p>
    }
    return(
        <>
        <div className="skill-detail">
        <h2>{selectedSkill.name}</h2>
        <span className="level">Level:{selectedSkill.level}</span>
        <p>Description:{selectedSkill.description}</p>
        <div className="progressbox">
        <div className="progress-fill" style={{width:`${selectedSkill.progress}%`}}></div></div>
        <p>{selectedSkill.progress}%completed</p>
        <h3>What to learn next</h3>
        <ul>
            {selectedSkill.next.map((item,index)=>{
            return<li key={index}>{item}</li>})}
        </ul>
        <button onClick={()=>navigate("/Dashboard")} className="btn2">&larr; Back to Dashboard</button>
        </div>
        </>
    )
}
export default SkillDetail;