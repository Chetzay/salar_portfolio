import React from "react";

export default function Navbar({ setPage, activePage }) {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>My Portfolio</h2>

      <div style={styles.links}>
        <button
          onClick={() => setPage("home")}
          style={{
            ...styles.btn,
            ...(activePage === "home" ? styles.activeBtn : {})
          }}
        >
          Home
        </button>

        <button
          onClick={() => setPage("projects")}
          style={{
            ...styles.btn,
            ...(activePage === "projects" ? styles.activeBtn : {})
          }}
        >
          Projects
        </button>

        <button
          onClick={() => setPage("skills")}
          style={{
            ...styles.btn,
            ...(activePage === "skills" ? styles.activeBtn : {})
          }}
        >
          Skills
        </button>

        <button
          onClick={() => setPage("about")}
          style={{
            ...styles.btn,
            ...(activePage === "about" ? styles.activeBtn : {})
          }}
        >
          About
        </button>

        <button
          onClick={() => setPage("contact")}
          style={{
            ...styles.contactBtn,
            ...(activePage === "contact" ? styles.activeContact : {})
          }}
        >
          Contact
        </button>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    background: "rgba(12, 22, 53, 0.85)",
    backdropFilter: "blur(8px)",
    padding: "1rem 2.5rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom: "2px solid #FFD523",
    boxShadow: "0 4px 18px rgba(0,0,0,0.35)",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },

  logo: {
    margin: 0,
    fontSize: "1.7rem",
    fontWeight: "800",
    letterSpacing: "1px",
    color: "#FFD523",
    textShadow: "0 0 8px rgba(255, 213, 35, 0.5)",
    cursor: "pointer",
  },

  links: {
    display: "flex",
    gap: "1.5rem",
    alignItems: "center",
  },

  btn: {
    background: "transparent",
    border: "none",
    color: "white",
    fontSize: "1.05rem",
    fontWeight: "500",
    cursor: "pointer",
    paddingBottom: "4px",
    transition: "0.3s",
    position: "relative",
  },

  // 🔥 ACTIVE EFFECT FOR NORMAL BUTTONS
  activeBtn: {
    color: "#FFD523",
    fontWeight: "700",
    borderBottom: "2px solid #FFD523",
  },

  contactBtn: {
    background: "#FFD523",
    color: "#0C1635",
    padding: "0.6rem 1.2rem",
    fontSize: "1rem",
    borderRadius: "8px",
    border: "none",
    fontWeight: "700",
    cursor: "pointer",
    transition: "0.3s",
    boxShadow: "0 4px 10px rgba(255, 213, 35, 0.4)",
  },

  // 🔥 ACTIVE CONTACT BUTTON EFFECT
  activeContact: {
    boxShadow: "0 0 12px #FFD523, 0 0 25px rgba(255,213,35,0.7)",
  },
};
