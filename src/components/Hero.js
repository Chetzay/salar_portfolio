import React from "react";
import myPhoto from "../assets/hello.png";

export default function Hero() {
  return (
    <section style={styles.hero}>
      <div style={styles.content}>

        {/* LEFT SIDE – PROFILE PHOTO */}
        <div style={styles.left}>
          <img src={myPhoto} alt="My portrait" style={styles.photo} />
        </div>

        {/* RIGHT SIDE – TEXT CONTENT */}
        <div style={styles.right}>
          <h1 style={styles.title}>Hello, I'm Frietze 👋</h1>
          <p style={styles.subtitle}>
            I am a Computer Science student who enjoys creating websites 
            and mobile apps. I love exploring new technologies and finding 
            ways to turn simple ideas into useful, meaningful tools.
          </p>
        </div>

      </div>
    </section>
  );
}

const styles = {
  hero: {
    minHeight: "85vh",
    display: "flex",
    justifyContent: "center",   // ⬅ Centers everything as a group
    alignItems: "center",
    background: "linear-gradient(135deg, #0c1635, #1e2a47)",
    padding: "3rem 2rem",
    color: "white",
  },

  /* WRAPPER TO KEEP CONTENT CENTERED */
  content: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "2.5rem",
    maxWidth: "1100px",       // ⬅ Keeps layout perfectly centered
    width: "100%",
  },

  /* LEFT SIDE */
  left: {
    display: "flex",
    justifyContent: "center",
    flex: 1,
  },

  /* RIGHT SIDE */
  right: {
    flex: 1,
    textAlign: "left",
  },

  /* TITLE */
  title: {
    fontSize: "3rem",
    fontWeight: "700",
    marginBottom: "1rem",
  },

  /* SUBTITLE */
  subtitle: {
    fontSize: "1.25rem",
    opacity: 0.9,
    lineHeight: "1.7",
  },

  /* PHOTO */
  photo: {
    width: "360px",
    height: "360px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "8px solid #FFD523",
    boxShadow: "0 0 30px rgba(255,213,35,0.4)",
  },
};
