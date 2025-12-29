import React from "react";
import "../styles/About.css";

function About() {
  return (
    <div className="about">
      <div className="aboutTop"></div>

      <div className="aboutBottom">
        <h1>Our Story</h1>

        <p>
          At <strong>MyDream Cafe</strong>, every cup of coffee and every plate of
          food tells a story — a story of passion, flavor, and togetherness.
          What started as a small dream has grown into a cozy place where hearts
          meet and cravings disappear.
        </p>

        <p>
          We handcraft our menu with love, blending fresh ingredients, comforting
          flavors, and a touch of creativity. From cheesy pizzas and loaded
          burgers to refreshing drinks and sweet desserts, each bite is made to
          make you smile.
        </p>

        <p>
          More than just a café, MyDream Cafe is a space to pause, relax, laugh,
          and create memories. Whether you’re catching up with friends, working
          quietly, or celebrating little moments, we’re here to make it special.
        </p>

        <p className="highlight">
          ✨ Come hungry, leave happy — that’s the MyDream Cafe promise ✨
        </p>
      </div>
    </div>
  );
}

export default About;
