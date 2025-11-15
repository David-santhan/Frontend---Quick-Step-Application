import logo from './logo.svg';
import './App.css';
import Login from "./Components/Login"
import Adminhome from './Components/Adminhome';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Staffhome from './Components/Staffhome';
import StudentHome from './Components/StudentHome';

function App() {
  return (
    <div className="App">
     <BrowserRouter>
     <Routes>
      <Route path='/' element={<Login/>}></Route>
      <Route path='/adminhome' element={<Adminhome/>}></Route>
      <Route path='/staffhome' element={<Staffhome/>}></Route>
      <Route path='/studenthome' element={<StudentHome/>}></Route>

     </Routes>

     </BrowserRouter>
    </div>
  );
}

export default App;
