import React from 'react';
import { Link } from 'react-router-dom';

const AboutUs = () => {
  return (
    <main style={{ minHeight: '80vh', background: 'transparent', color: 'inherit', padding: '4rem 1rem' }}>
      <style>{"@import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;700&display=swap'); .about-dancing { font-family: 'Dancing Script', cursive; }"}</style>
      <div className="about-dancing" style={{ maxWidth: 900, margin: '0 auto', fontFamily: 'Dancing Script', marginTop: "5%" }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>About Us</h1>
        <p style={{ fontSize: '1.5rem', lineHeight: 1.6, marginBottom: '1rem' }}>
          Mama Jo's Soul Eatery is a warm, family-run spot serving classic soul food with love. We focus on seasonal ingredients,
          timeless recipes, and a friendly atmosphere where everyone feels at home.
        </p>

        <p style={{ fontSize: '1.5rem', lineHeight: 1.6, marginBottom: '1rem' }}>
          Our menu is inspired by generations of home cooking. We simmer, slow-cook, and season with care so every bite tastes
          like tradition.
        </p>

        <p style={{ fontSize: '1.5rem', lineHeight: 1.6, marginBottom: '2rem' }}>
          Come join us for comfort food, great conversation, and a cozy table — open daily.
        </p>

        <Link to="/" style={{ display: 'inline-block', padding: '10px 16px', borderRadius: 8, background: 'rgba(255,255,255,0.08)', color: 'white', textDecoration: 'none', marginLeft: '45%', fontSize: '1.5rem' }}>
          Back to Home
        </Link>
      </div>
    </main>
  );
};

export default AboutUs;
