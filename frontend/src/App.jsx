import HomePage from "./pages/homepage";
import { Route, Routes } from "react-router-dom"
import Login from "./pages/Login";
import Register from "./pages/register";
import Admin from "./pages/Admin";
import HR from "./pages/HR_dashboard";
import EmployeeDash from "./pages/EmployeDashbord";
function App(){
  return <>
  <Routes>
    <Route path="/" element={<HomePage/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route path="/register" element={<Register/>}/>
    <Route path="/admin" element={<Admin/>}/>
    <Route path="/hr" element={<HR/>}/>
    <Route path="/employeeDash" element={<EmployeeDash/>}/>

  </Routes>
  </>
}
export default App