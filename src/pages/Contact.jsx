import { useNavigate } from "react-router-dom";

let Contact=()=>{
    const navigate =useNavigate();
    return(
        <>
        <div className="contact-container">
        <h1>Contact Us</h1>
        <p>
        If you have any questions, suggestions, or feedback about the Skill
        Tracker, feel free to reach out.
        </p>
        <div className="contact-info">
        <p><strong>Email:</strong> skilltracker@gmail.com</p>
        <p><strong>Phone:</strong> +91 98765 43210</p>
        <p><strong>Location:</strong> India</p>
        </div>
        <button onClick={()=>navigate("/Dashboard")} className="d-btn">&larr; Back to Dashboard</button>
        </div>
        </>
    )
}
export default Contact