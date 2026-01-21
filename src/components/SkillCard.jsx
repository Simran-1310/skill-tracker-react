import { useContext } from "react";
import {AuthContext} from"../context/AuthContext"
import { useNavigate } from "react-router-dom";

let SkillCard=({skill})=>{
    const{setSelectedSkill}=useContext(AuthContext);
    const navigate =useNavigate();

    const handleClick=()=>{
        setSelectedSkill(skill);
        navigate("/skilldetail")
    }
    return(
        <>
        <div className="skill-card">
        <h2>{skill.name}</h2>
        <p>Level:{skill.level}</p>
        <button onClick={handleClick} className="btn2">View Detail</button>
        </div>
        </>
    )
}
export default SkillCard;