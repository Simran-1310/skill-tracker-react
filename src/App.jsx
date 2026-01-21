import { RouterProvider,createBrowserRouter } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SkillDetail from "./pages/SkillDetail";
import'./App.css'
import Contact from "./pages/Contact";
import Register from "./pages/Register";


let App=()=>{
    const router=createBrowserRouter([
        {
            path:"/",
            element:<div>
              <Navbar/> <Home/>
            </div>
          },
          {
            path:"/Dashboard",
            element:<div>
              <Navbar/> <Dashboard/>
            </div>
          },
          {
            path:"/Login",
            element:<div>
              <Navbar/> <Login/>
            </div>
          },
          {
            path:"/Register",
            element:<div>
              <Navbar/> <Register/>
            </div>
          },
          {
            path:"/SkillDetail",
            element:<div>
              <Navbar/> <SkillDetail/>
            </div>
          },
          {
            path:"/Contact",
            element:<div>
              <Navbar/> <Contact/>
            </div>
          }
          
    ])
    return(
        <>
            <RouterProvider router={router}/>
            <Footer/>
        </>
    )
}
export default App;