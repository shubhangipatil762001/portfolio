import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Registration from "./registration";
import Login from "./login";
import StudentInfo from "./student-info";

function App() {
  return (
    <Router>
      <Routes>
        
        <Route path="/" element={<Registration />} />
        <Route path="/login" element={<Login />} />
        <Route path="/student-info" element={<StudentInfo />} />

      </Routes>
    </Router>
  );
}

export default App;
