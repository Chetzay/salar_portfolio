import React from "react";

export default function Skills() {
  return (
    <section style={styles.container}>
      <h1 style={styles.mainTitle}>My Skills</h1>

      <div style={styles.grid}>
        
        {/* LEFT SIDE — CORE DESIGN & CREATIVE SKILLS */}
        <div>
          <SkillCategory
            title="🎨 Graphic & Visual Design"
            items={[
              "Poster & banner layout",
              "Logo creation & branding",
              "Voucher, flyer, and brochure design",
              "Infographic creation",
              "Social media graphics (FB/IG posts, covers, ads)",
              "Event tarpaulin & marketing materials",
            ]}
            tools={["Canva", "Adobe Photoshop", "Adobe Illustrator", "Figma"]}
            description="I create clean, modern, and visually appealing designs with focus on branding consistency and color harmony."
          />

          <SkillCategory
            title="🖥️ UI/UX Design"
            items={[
              "Wireframes (low to high fidelity)",
              "Mobile & web screen design",
              "Interactive prototypes",
              "User flow & UX documentation",
              "Responsive layout design",
            ]}
            tools={["Figma (primary)", "Adobe XD"]}
            description="I design user-centered interfaces through thoughtful layout, interaction flow, and visual structure."
          />

          <SkillCategory
            title="🎬 Multimedia & Content Editing"
            items={[
              "Video cutting & transitions",
              "Text animation & overlays",
              "Reels & promo videos",
              "Photo enhancements",
            ]}
            tools={["CapCut", "Adobe Premiere Pro", "After Effects (basic)"]}
            description="I produce clean multimedia content suited for advertising, branding, and social media marketing."
          />

          <SkillCategory
            title="📦 Branding & Creative Production"
            items={[
              "Brand color palette creation",
              "Logo systems & variants",
              "Certificate & layout",
              "Event vouchers & souvenirs",
              "Presentation & slide deck templates",
            ]}
            description="I help organizations build strong branding through cohesive visual identity systems."
          />

          <SkillCategory
            title="💼 Technical & Productivity Skills"
            items={[
              "Microsoft Office (Word, PPT, Excel)",
              "Google Workspace",
             
            ]}
            tools={[
              "Basic HTML/CSS knowledge",
              "Understanding UI workflows",
              "Asset optimization",
              "Simple website adjustments",
            ]}
          />

          <SkillCategory
            title="✨ Soft Skills"
            items={[
              "Creativity & originality",
              "Attention to detail",
              "Good communication",
              "Time management",
              "Adaptability & willingness to learn",
            ]}
          />

          <p style={styles.summary}>
            <strong></strong>  
            A passionate fresh graduate capable of delivering UI/UX designs, visual graphics, 
            branding materials, posters, vouchers, multimedia edits, and digital assets using 
            modern tools like Canva, Adobe Suite, and Figma.
          </p>
        </div>

        {/* RIGHT SIDE — TECHNICAL SKILL BARS + CIRCLES */}
        <div style={styles.rightSide}>
          <h2 style={styles.subTitle}>Technical Skills</h2>

          <SkillBar name="HTML" percent={95} />
          <SkillBar name="CSS" percent={91} />
          <SkillBar name="JavaScript" percent={85} />
          <SkillBar name="React JS" percent={79} />

          <h2 style={{ ...styles.subTitle, marginTop: "2rem" }}>
            Tools & Technologies
          </h2>

          <div style={styles.circleGrid}>
            <CircleSkill name="React" percent={65} />
            <CircleSkill name="jQuery" percent={85} />
            <CircleSkill name="Node" percent={65} />
            <CircleSkill name="CMD" percent={85} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------- COMPONENTS -------------------------- */

function SkillCategory({ title, description, items = [], tools = [] }) {
  return (
    <div style={styles.categoryBox}>
      <h3 style={styles.categoryTitle}>{title}</h3>
      {description && <p style={styles.categoryDesc}>{description}</p>}

      {items.length > 0 && (
        <ul style={styles.list}>
          {items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      )}

      {tools.length > 0 && (
        <p style={styles.tools}>
          <strong>Tools:</strong> {tools.join(", ")}
        </p>
      )}
    </div>
  );
}

function SkillBar({ name, percent }) {
  return (
    <div style={styles.barContainer}>
      <span>{name}</span>
      <span style={styles.percent}>{percent}%</span>
      <div style={styles.barBackground}>
        <div style={{ ...styles.barFill, width: percent + "%" }}></div>
      </div>
    </div>
  );
}

function CircleSkill({ name, percent }) {
  const rotation = (percent / 100) * 360;
  return (
    <div style={styles.circleWrapper}>
      <div
        style={{
          ...styles.circle,
          background: `conic-gradient(#FFD523 ${rotation}deg, #333 0deg)`,
        }}
      >
        <div style={styles.circleInner}>
          <span>{name}-{percent}</span>
        </div>
      </div>
    </div>
  );
}

/* -------------------------- STYLES -------------------------- */

const styles = {
  container: {
    padding: "3rem",
    color: "white",
    background: "black",
  },

  mainTitle: {
    textAlign: "center",
    fontSize: "2.6rem",
    marginBottom: "2.5rem",
    color: "#FFD523",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "1.5fr 1fr",
    gap: "2rem",
  },

  rightSide: {
    marginTop: "1rem",
  },

  subTitle: {
    color: "#FFD523",
    marginBottom: "1rem",
  },

  /* Bars */
  barContainer: {
    marginBottom: "1rem",
  },

  barBackground: {
    height: "7px",
    background: "#444",
    borderRadius: "5px",
  },

  barFill: {
    height: "7px",
    background: "#FFD523",
    borderRadius: "5px",
  },

  percent: {
    float: "right",
    fontSize: "0.9rem",
  },

  /* Circles */
  circleGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "1.5rem",
  },

  circleWrapper: {
    textAlign: "center",
  },

  circle: {
    width: "110px",
    height: "110px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  circleInner: {
    width: "80px",
    height: "80px",
    backgroundColor: "black",
    borderRadius: "50%",
    color: "#FFD523",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "0.9rem",
  },

  /* Category Boxes */
  categoryBox: {
    marginBottom: "2rem",
  },

  categoryTitle: {
    fontSize: "1.4rem",
    color: "#FFD523",
  },

  categoryDesc: {
    marginBottom: "0.5rem",
    opacity: 0.9,
  },

  list: {
    marginTop: "0.3rem",
    marginBottom: "0.5rem",
    paddingLeft: "1rem",
    listStyle: "disc",
  },

  tools: {
    opacity: 0.9,
  },

  summary: {
    marginTop: "2rem",
    fontStyle: "italic",
    opacity: 0.9,
  },
};
