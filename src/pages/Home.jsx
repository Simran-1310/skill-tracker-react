import'./../App.css'
import { Link } from "react-router-dom";


let Home=()=>{
    return(
        <>
        <div className="home-container">
            <h1 className='title'>Mini Skill Tracker</h1>
            <p className="description">This is a simple React Project lets you track your skill.
                Login to view your dashboard and explore your skills!
            </p>
        <Link to="/Login" className="btn">
          Get Started &rarr;
        </Link>
        </div>

        <div className="features">
        <h2>Why use Skill Tracker?</h2>
        <div className="content">
          <div className="points"> Track your skills easily</div>
          <div className="points"> Set your skill level</div>
          <div className="points"> Improve step by step</div>
        </div>
      </div>
      <div className="features">
        <h2>How it Works</h2>
        <div className="content">
          <div className="points"> Login to your account</div>
          <div className="points"> View your dashboard</div>
          <div className="points"> Track and manage your skills</div>
        </div>
      </div>
        </>
    )
}
export default Home;