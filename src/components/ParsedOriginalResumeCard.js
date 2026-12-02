import "./ParsedOriginalResumeCard.css";

export default function ParsedOriginalResumeCard() {
  return (
    <section className="card">
      <section className="ResumeSection">
        <p className="pdf">PDF</p>
        <section className="ResumeSectionText">
          <p className="PDFname">John_Doe_CV.pdf</p>
          <p className="Parsed">✓ Resume parsed</p>
        </section>
      </section>
      <section className="JobDetail">
        <p className="JobTitle">Product designer · 5 years</p>
        <p>Figma · Prototyping · Design systems</p>
      </section>
      <section className="Buttons">
        <p className="ReviewButton">Review extracted details</p>
        <p className="ReplaceButton">Replace</p>
      </section>
    </section>
  );
}