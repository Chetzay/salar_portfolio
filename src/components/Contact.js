import React from "react";

export default function Contact() {
  return (
    <section style={styles.section}>
      <h1 style={styles.title}>Contact Me</h1>

      <div style={styles.card}>
        <h2 style={styles.name}>FRIETZE E. SALAR</h2>
        <p style={styles.role}>UI/UX Designer • Graphic Artist • Creative Editor</p>

        <div style={styles.infoGroup}>
          <h3 style={styles.label}>📍 Location</h3>
          <p style={styles.text}>Barobo, Surigao del Sur, Philippines</p>
        </div>

        <div style={styles.infoGroup}>
          <h3 style={styles.label}>📧 Email</h3>
          <p style={styles.text}>frietzesalar629@gmail.com</p>
        </div>

        <div style={styles.infoGroup}>
          <h3 style={styles.label}>📱 Mobile Number</h3>
          <p style={styles.text}>09638222626</p>
        </div>

        <div style={styles.infoGroup}>
          <h3 style={styles.label}>🌐 Portfolio Website</h3>
          <p style={styles.text}>your-portfolio-link.com</p>
        </div>

        <div style={styles.infoGroup}>
          <h3 style={styles.label}>📘 Facebook Page</h3>
          <p style={styles.text}>facebook.com/frietze.salar.design</p>
        </div>

        <div style={styles.infoGroup}>
          <h3 style={styles.label}>📷 Instagram</h3>
          <p style={styles.text}>@frietze.creative</p>
        </div>

        <div style={styles.infoGroup}>
          <h3 style={styles.label}>🗂 Google Drive Portfolio</h3>
          <p style={styles.text}>drive.google.com/yourfolder</p>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "3rem 2rem",
    background: "black",
    color: "white",
    textAlign: "center",
    minHeight: "100vh",
  },

  title: {
    fontSize: "2.4rem",
    color: "#FFD523",
    marginBottom: "2rem",
  },

  card: {
    background: "#111",
    padding: "2rem",
    borderRadius: "12px",
    maxWidth: "600px",
    margin: "0 auto",
    border: "1px solid #FFD523",
    boxShadow: "0 0 15px rgba(255, 213, 35, 0.2)",
  },

  name: {
    fontSize: "1.8rem",
    fontWeight: "700",
    letterSpacing: "1px",
    marginBottom: "0.5rem",
    color: "#FFD523",
  },

  role: {
    fontSize: "1.1rem",
    opacity: 0.9,
    marginBottom: "2rem",
  },

  infoGroup: {
    marginBottom: "1.5rem",
    textAlign: "left",
  },

  label: {
    fontSize: "1.1rem",
    fontWeight: "600",
    color: "#FFD523",
    marginBottom: "0.3rem",
  },

  text: {
    fontSize: "1rem",
    opacity: 0.9,
    marginLeft: "0.5rem",
  },
};
