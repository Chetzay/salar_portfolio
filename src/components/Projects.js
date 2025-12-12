import React from "react";

export default function Projects() {
  return (
    <section style={styles.section}>
      <h1 style={styles.title}>My Projects</h1>

      <div style={styles.grid}>
        
        {/* PROJECT 1 */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Information System Development Project</h2>
          <p style={styles.role}>Documentation Specialist • DICT – ILCDB</p>

          <p style={styles.desc}>
            A collaborative web-based information system project aimed at digitizing workflows
            and improving data processing. I handled documentation across the system development
            lifecycle, ensuring accuracy, structure, and usability.
          </p>

          <h3 style={styles.subTitle}>Key Contributions</h3>
          <ul style={styles.list}>
            <li>Created SRS, SDD, User Manual, Use Cases, ERD, DFD</li>
            <li>Participated in system analysis & requirements gathering</li>
            <li>Checked UI functionality and documented issues</li>
            <li>Prepared reports, slide decks, and coordinated tasks</li>
          </ul>

          <p style={styles.tools}>
            <strong>Tools:</strong> Google Docs, MS Office, Trello, Figma, Canva, GitHub
          </p>
        </div>

        {/* PROJECT 2 */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>ILCDB ICT Support & Digital Literacy Assistance</h2>
          <p style={styles.role}>ICT Support Intern • DICT – ILCDB</p>

          <p style={styles.desc}>
            Provided administrative and documentation support for ICT literacy programs under DICT.
            Helped organize digital files, edit training modules, track meeting notes, and prepare visual materials.
          </p>

          <h3 style={styles.subTitle}>Key Contributions</h3>
          <ul style={styles.list}>
            <li>Managed, organized, and archived digital files</li>
            <li>Drafted and formatted official documents</li>
            <li>Edited modules and training resources</li>
            <li>Assisted with meeting notes and reports</li>
          </ul>

          <p style={styles.tools}>
            <strong>Skills Gained:</strong> Communication, documentation, file management
          </p>
        </div>

        {/* PROJECT 3 */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Undergraduate Research / Thesis Project</h2>
          <p style={styles.role}>Researcher • Documentation Lead</p>

          <p style={styles.desc}>
            Led major parts of the research writing and documentation including literature review,
            research gaps, conceptual framework, and instrument development.
          </p>

          <h3 style={styles.subTitle}>Key Contributions</h3>
          <ul style={styles.list}>
            <li>Wrote RRL, synthesis, and research gaps</li>
            <li>Designed survey questionnaires</li>
            <li>Prepared conceptual framework</li>
            <li>Created research presentation materials</li>
          </ul>

          <p style={styles.tools}>
            <strong>Skills:</strong> Research writing, documentation, analysis, academic formatting
          </p>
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
    minHeight: "100vh",
  },

  title: {
    fontSize: "2.6rem",
    textAlign: "center",
    marginBottom: "2rem",
    color: "#FFD523",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "2rem",
  },

  // CARD DESIGN
  card: {
    background: "#111",
    border: "1px solid #FFD523",
    padding: "1.8rem",
    borderRadius: "12px",
    boxShadow: "0 0 15px rgba(255, 213, 35, 0.2)",
    transition: "0.3s",
  },

  cardTitle: {
    fontSize: "1.5rem",
    marginBottom: "0.3rem",
    color: "#FFD523",
  },

  role: {
    opacity: 0.8,
    fontStyle: "italic",
    marginBottom: "1rem",
  },

  desc: {
    fontSize: "1rem",
    opacity: 0.9,
    lineHeight: "1.6",
    marginBottom: "1rem",
  },

  subTitle: {
    fontSize: "1.1rem",
    marginBottom: "0.5rem",
    color: "#FFD523",
  },

  list: {
    marginLeft: "1.2rem",
    marginBottom: "1rem",
    lineHeight: "1.5",
  },

  tools: {
    marginTop: "1rem",
    opacity: 0.9,
    fontSize: "0.95rem",
  },
};
