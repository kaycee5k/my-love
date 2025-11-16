import { useState } from "react";
import { motion } from "framer-motion";
import Confetti from "react-confetti";
import "./App.css";

export default function AskHerOut() {
  const [answered, setAnswered] = useState(false);
  const [hoverNo, setHoverNo] = useState(false);

  const handleYes = () => setAnswered(true);

  return (
    <div className="page-container">
      {answered && (
        <Confetti width={window.innerWidth} height={window.innerHeight} numberOfPieces={300} />
      )}

      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="floating-heart"
          initial={{ y: "100vh", x: Math.random() * window.innerWidth }}
          animate={{ y: -200, rotate: 360 }}
          transition={{ duration: Math.random() * 5 + 5, repeat: Infinity, ease: "linear" }}
        >
          {["💘","💖","💞","💋","❤️"][Math.floor(Math.random()*5)]}
        </motion.div>
      ))}

      {!answered ? (
        <div className="card">
          <img src="/her1.jpeg" alt="Her Photo" className="hero-photo" />
          <h1 className="title">Hey Chioma Victoria Uzor <br/>AKA (Omalicha Nwa) 💗</h1>
          <p className="message">
            You make my world brighter every single day. I appreciate you more than words can say. I'm lucky
            to have you in my life.
          </p>

          <h2 className="question">Will you be my girlfriend? 💞</h2>

          <div className="button-row">
            <button onClick={handleYes} className="btn yes-btn">Yes</button>

            <button
              onMouseEnter={() => setHoverNo(true)}
              onMouseLeave={() => setHoverNo(false)}
              onClick={handleYes}
              className="btn no-btn"
            >
              {hoverNo ? "Yes" : "No"}
            </button>
          </div>
        </div>
      ) : (
        <div className="card">
          <h1 className="title">🎉 Congratulations! 🎉</h1>
          <p className="message">You are now officially my most loved girlfriend 💗</p>
        </div>
      )}
    </div>
  );
}
