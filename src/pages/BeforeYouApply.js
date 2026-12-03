import { BrowserRouter, Link } from 'react-router-dom';
import '../App.css';
import BottomNavBar from '../components/bottomnavbar.js';
import ParsedOriginalResumeCard from "../components/ParsedOriginalResumeCard.js"

function BeforeYouApply() {

  
  return (
    <section className="App">
        <p className="time">9:41</p>
        <p className="TopRightButtons">•••  ▰</p>
        <main>
            <ParsedOriginalResumeCard />
            <h1>Recommended for you</h1>
            <p>Based on your resume's skills and experience</p>
        </main>
        <BottomNavBar />
    </section>
  );
}

export default BeforeYouApply;