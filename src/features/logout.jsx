import "./logout.css"
import { useDispatch ,useSelector} from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../Slices/authSlice";
function Logout({setLogOut}){
    const dispatch=useDispatch()
    const navigate=useNavigate()
    const user=useSelector((state)=>state.auth.role)
    function handleLogOut(){
         dispatch(logout())
if(user==="admin"){
navigate("/admin-login");
}else
  navigate("/user-login");
    }
     return(
         <div className="logout-overlay">
        <div className="logout-box">
            <h3>Are you confirmed to logout?</h3>
            <br>
            </br>
            <div className="btn-box">
                <button onClick={()=>{setLogOut(false)}}>Cancle</button>
                
            
            <button onClick={handleLogOut}>Ok</button>
            </div>
            
        </div>
        </div>
     )
}
export default Logout;