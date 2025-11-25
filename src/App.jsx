import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Task from "./components/Task";
import Approach from "./components/Approach";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/task" element={<Task />} />
        <Route path="/approach/*" element={<Approach />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
