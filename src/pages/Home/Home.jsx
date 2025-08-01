import React from "react";
import "./Home.css";
import Navbar from "../../components/Navbar/Navbar";
import hero_banner from "../../assets/hero_banner.jpg";
import hero_title from "../../assets/hero_title.png";
import play_icon from "../../assets/play_icon.png";
import info_icon from "../../assets/info_icon.png";
import TitleCard from "../../components/TiltleCards/TitleCard";
import Footer from "../../components/Footer/Footer";

const Home = () => {
  return (
    <div className="home">
      <Navbar />
      <div className="hero">
        <img src={hero_banner} alt="hero_banner" className="banner-img" />
        <div className="hero-caption">
          <img src={hero_title} alt="hero_title" className="caption-img" />
          <p>
            Discovering his ties to a secret ancient order, a young man living
            in modern Istanbul embarks on a quest to save the city from an
            immortal enemy.
          </p>
          <div className="hero-btns">
            <button className="btn">
              <img src={play_icon} alt="" />
              Play
            </button>
            <button className="btn dark-btn">
              <img src={info_icon} alt="" />
              More Info
            </button>
          </div>
          <div className="title-cards">
            <TitleCard />
          </div>
        </div>
      </div>
      <div className="more-cards">
        <TitleCard title={"Blockbluster Movies"} category={"top_rated"} page={1} />
        <TitleCard title={"Only on Netflix"} category={"popular"} page={2} />
        <TitleCard title={"Upcoming"} category={"upcoming"} page={3} />
        <TitleCard title={"Top picks for you"} category={"now_playing"} page={4} />
      </div>
      <Footer />
    </div>
  );
};

export default Home;
