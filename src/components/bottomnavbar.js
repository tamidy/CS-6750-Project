import "./bottomnavbar.css";
import GridIcon from "../assets/gridicon.png";
import BagIcon from "../assets/bagicon.png";
import UserIcon from "../assets/usericon.png";
import HomeIndicator from "../assets/HomeIndicator.png";

export default function BottomNavBar() {
  return (
    <section className="BottomNavBar">
      <section className="BottomNavBarLinks">
        <section className="Discover">
          <img src={GridIcon} alt="Grid icon" width="25px" />
          <p>Discover</p>
        </section>
        <section className="Activity">
          <img src={BagIcon} alt="Bag icon" width="25px" />
          <p>Activity</p>
        </section>
        <section className="Profile">
          <img src={UserIcon} alt="User icon" width="25px" />
          <p>Profile</p>
        </section>
      </section>
      <img src={HomeIndicator} alt="Home indicator" className="HomeIndicator" />
    </section>
  );
}