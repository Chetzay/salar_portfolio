import React from "react";

export default function About() {
  return (
    <section style={styles.section}>
      <h1 style={styles.title}>HI, I'M FRIETZE</h1>

      <p style={styles.text}>
        I am a Bachelor of Science in Computer Science (BSCS) student who is passionate about 
        building modern digital solutions through AI, mobile application development, and 
        web technologies. I enjoy transforming ideas into functional systems and continuously 
        improving my skills in programming, UI/UX design, and software engineering.  
        <br /><br />
        My journey in technology is driven by curiosity and the desire to create meaningful 
        projects that solve real-world problems. Whether it's developing applications, exploring 
        artificial intelligence, or designing user-friendly interfaces, I strive to produce work 
        that is both impactful and innovative.  
        <br /><br />
        This section represents my background, experiences, and the goals that shape my path as an 
        aspiring developer.
      </p>
    </section>
  );
}

const styles = {
  section: {
    padding: "4rem 2rem",
    color: "white",
    textAlign: "center",       // ⬅ Center all content
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },

  title: {
    fontSize: "2.4rem",
    marginBottom: "1.5rem",
    letterSpacing: "1px",
    fontWeight: "700",
  },

  text: {
    fontSize: "1.1rem",
    maxWidth: "750px",
    lineHeight: "1.8",
    opacity: 0.9,
  },
};
