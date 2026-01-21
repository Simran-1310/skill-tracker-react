import { Link } from "react-router-dom";
import'./Navbar.css'
import { AuthContext } from "../context/AuthContext";
import { useContext } from "react";

let Navbar=()=>{
   const
   {isLoggedIn,logout}=useContext(AuthContext);
    return(
        <>
        <div className="nav">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/Dashboard" className="nav-link">Dashboard</Link>
            <Link to="/Contact" className="nav-link">Contact Us</Link>
            {isLoggedIn?(
        <button onClick={logout}className="log-out">Logout</button>):(<Link to="/Login" className="nav-link">Login</Link>)}
            
        </div>
        </>
    )
}
export default Navbar;