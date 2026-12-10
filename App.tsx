// @ts-ignore
import React from "react";

export default function App() {
  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.logo}>MyWebsite</div>

        <nav style={styles.nav}>
          <a style={styles.link} href="#home">Асосӣ</a>
          <a style={styles.link} href="#about">Дар бораи мо</a>
          <a style={styles.link} href="#services">Хизматҳо</a>
          <a style={styles.link} href="#contact">Тамос</a>
        </nav>
      </header>

      <section id="home" style={styles.hero}>
        <div style={styles.heroText}>
          <h1 style={styles.title}>
            Сайти муосир бо React
          </h1>

          <p style={styles.subtitle}>
            Мо барои шумо сайтҳои зебо, тез ва мувофиқ барои телефон месозем.
          </p>

          <button style={styles.button}>
            Оғоз кардан
          </button>
        </div>

        <div style={styles.heroBox}>
          <h2 style={styles.boxTitle}>React Website</h2>
          <p style={styles.boxText}>
            Дизайни замонавӣ, содда ва қулай.
          </p>
        </div>
      </section>

      <section id="about" style={styles.section}>
        <h2 style={styles.sectionTitle}>Дар бораи мо</h2>
        <p style={styles.sectionText}>
          Мо як гурӯҳи эҷодӣ ҳастем, ки сайтҳои касбӣ ва барномаҳои веб месозем.
          Ҳадафи мо сохтани маҳсулоти босифат ва фаҳмо барои ҳар як муштарӣ аст.
        </p>
      </section>

      <section id="services" style={styles.services}>
        <h2 style={styles.sectionTitle}>Хизматҳои мо</h2>

        <div style={styles.cards}>
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Сохтани сайт</h3>
            <p style={styles.cardText}>
              Сайтҳои шахсӣ, тиҷоратӣ ва корпоративӣ.
            </p>
          </div>

          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Дизайн</h3>
            <p style={styles.cardText}>
              Намуди зебо, оддӣ ва мувофиқ барои ҳамаи дастгоҳҳо.
            </p>
          </div>

          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Дастгирӣ</h3>
            <p style={styles.cardText}>
              Кӯмак ва навсозии сайт баъди омода шудан.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" style={styles.contact}>
        <h2 style={styles.sectionTitle}>Бо мо тамос гиред</h2>

        <div style={styles.contactBox}>
          <input style={styles.input} type="text" placeholder="Номи шумо" />
          <input style={styles.input} type="email" placeholder="Email" />
          <textarea style={styles.textarea} placeholder="Паёми шумо"></textarea>

          <button style={styles.button}>
            Фиристодан
          </button>
        </div>
      </section>

      <footer style={styles.footer}>
        <p>© 2026 MyWebsite. Ҳамаи ҳуқуқҳо ҳифз шудаанд.</p>
      </footer>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f4f7fb",
    color: "#222",
  },
  header: {
    backgroundColor: "#ffffff",
    padding: "20px 60px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
    position: "sticky",
    top: 0,
    zIndex: 10,
  },
  logo: {
    fontSize: "26px",
    fontWeight: "bold",
    color: "#4f46e5",
  },
  nav: {
    display: "flex",
    gap: "25px",
  },
  link: {
    textDecoration: "none",
    color: "#333",
    fontSize: "16px",
    fontWeight: "500",
  },
  hero: {
    minHeight: "80vh",
    padding: "60px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "40px",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    color: "white",
  },
  heroText: {
    maxWidth: "600px",
  },
  title: {
    fontSize: "56px",
    marginBottom: "20px",
    lineHeight: "1.1",
  },
  subtitle: {
    fontSize: "20px",
    lineHeight: "1.6",
    marginBottom: "30px",
  },
  button: {
    backgroundColor: "#ffcc00",
    color: "#222",
    border: "none",
    padding: "14px 28px",
    borderRadius: "8px",
    fontSize: "17px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  heroBox: {
    width: "330px",
    minHeight: "230px",
    backgroundColor: "rgba(255,255,255,0.15)",
    border: "1px solid rgba(255,255,255,0.3)",
    borderRadius: "20px",
    padding: "30px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
    backdropFilter: "blur(10px)",
  },
  boxTitle: {
    fontSize: "30px",
    marginBottom: "15px",
  },
  boxText: {
    fontSize: "18px",
    lineHeight: "1.5",
  },
  section: {
    padding: "70px 60px",
    textAlign: "center",
    backgroundColor: "#ffffff",
  },
  sectionTitle: {
    fontSize: "36px",
    marginBottom: "20px",
    color: "#222",
  },
  sectionText: {
    maxWidth: "800px",
    margin: "0 auto",
    fontSize: "18px",
    lineHeight: "1.8",
    color: "#555",
  },
  services: {
    padding: "70px 60px",
    textAlign: "center",
    backgroundColor: "#f4f7fb",
  },
  cards: {
    display: "flex",
    justifyContent: "center",
    gap: "25px",
    flexWrap: "wrap",
    marginTop: "35px",
  },
  card: {
    width: "280px",
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "15px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
  },
  cardTitle: {
    fontSize: "24px",
    color: "#4f46e5",
    marginBottom: "15px",
  },
  cardText: {
    fontSize: "16px",
    color: "#555",
    lineHeight: "1.6",
  },
  contact: {
    padding: "70px 60px",
    backgroundColor: "#ffffff",
    textAlign: "center",
  },
  contactBox: {
    maxWidth: "500px",
    margin: "30px auto 0",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    padding: "14px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "16px",
  },
  textarea: {
    padding: "14px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "16px",
    minHeight: "120px",
    resize: "vertical",
  },
  footer: {
    backgroundColor: "#111827",
    color: "white",
    textAlign: "center",
    padding: "25px",
  },
};
