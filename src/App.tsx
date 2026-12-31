import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import JobDetailPage from "./pages/JobDetailPage";
import JobsPage from "./pages/JobsPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/vagas" element={<JobsPage />} />
      <Route path="/vagas/:id" element ={<JobDetailPage />} />
    </Routes>
  )
}

export default App