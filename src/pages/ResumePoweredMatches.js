import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import BottomNavBar from './components/bottomnavbar.js';
import ParsedOriginalResumeCard from "./components/ParsedOriginalResumeCard.js"
import FormaRecommendation from './components/FormaRecommendation.js';
import OrbitRecommendation from './components/OrbitRecommendation.js';
import BeforeYouApply from './pages/BeforeYouApply.js';
import App from "../App.js";

function ResumePoweredMatches() {
  return (
    <BrowserRouter>
      <section className="App">
          <p className="time">9:41</p>
          <p className="TopRightButtons">•••  ▰</p>
          <main>
            <ParsedOriginalResumeCard />
            <h1>Recommended for you</h1>
            <p>Based on your resume's skills and experience</p>
            <Link to="/BeforeYouApply">
              <FormaRecommendation />
            </Link>
            <OrbitRecommendation />
          </main>
          <BottomNavBar />
      </section>

      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/BeforeYouApply" element={<BeforeYouApply />} />
      </Routes>
    </BrowserRouter>
  );
}

export default ResumePoweredMatches;