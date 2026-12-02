import "./FormaRecommendation.css";

export default function FormaRecommendation() {
  return (
    <section className="card">
      <section className="FormaTop">
        <p className="CompanyName">Google</p>
        <p className="PercentMatch">94% match</p>
      </section>
      <p className="JobTitle">Product designer</p>
      <p>$140k–$170k · Remote · Verified</p>
      <p className="JobBlurb">Matches your design systems experience</p>
    </section>
  );
}