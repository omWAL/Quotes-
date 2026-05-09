import React, { useEffect, useState } from "react";

export default function QuotesApp() {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const API_URL = "https://api.freeapi.app/api/v1/public/quotes";

  useEffect(() => {
    fetchQuotes();
  }, []);

  const fetchQuotes = async () => {
    try {
      setLoading(true);

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Failed to fetch quotes");
      }

      const result = await response.json();

      setQuotes(result.data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      {/* Header */}
      <header style={styles.header}>
        <h1 style={styles.title}>✨ Quotes Gallery</h1>
        <p style={styles.subtitle}>
          Read inspirational quotes from around the world
        </p>
      </header>

      {/* Content */}
      <main style={styles.container}>
        {loading && (
          <div style={styles.message}>
            <div style={styles.loader}></div>
            <p>Loading quotes...</p>
          </div>
        )}

        {error && (
          <div style={{ ...styles.message, color: "#ff4d4f" }}>
            {error}
          </div>
        )}

        {!loading && !error && (
          <div style={styles.grid}>
            {quotes.map((quote) => (
              <div key={quote.id} style={styles.card}>
                <div style={styles.quoteMark}>“</div>

                <p style={styles.quoteText}>
                  {quote.content}
                </p>

                <div style={styles.footer}>
                  <span style={styles.author}>
                    — {quote.author || "Unknown"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background:
      "linear-gradient(to right, #141e30, #243b55)",
    fontFamily: "Arial, sans-serif",
    padding: "20px",
    color: "#fff",
  },

  header: {
    textAlign: "center",
    marginBottom: "40px",
  },

  title: {
    fontSize: "42px",
    marginBottom: "10px",
    fontWeight: "bold",
  },

  subtitle: {
    fontSize: "18px",
    opacity: 0.8,
  },

  container: {
    maxWidth: "1200px",
    margin: "0 auto",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "25px",
  },

  card: {
    background: "rgba(255,255,255,0.12)",
    backdropFilter: "blur(10px)",
    borderRadius: "18px",
    padding: "25px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
    transition: "0.3s",
    border: "1px solid rgba(255,255,255,0.15)",
    position: "relative",
  },

  quoteMark: {
    fontSize: "60px",
    opacity: 0.2,
    position: "absolute",
    top: "10px",
    left: "15px",
  },

  quoteText: {
    fontSize: "18px",
    lineHeight: "1.7",
    marginBottom: "20px",
    position: "relative",
    zIndex: 1,
  },

  footer: {
    display: "flex",
    justifyContent: "flex-end",
  },

  author: {
    fontWeight: "bold",
    color: "#ffd369",
  },

  message: {
    textAlign: "center",
    fontSize: "20px",
    marginTop: "50px",
  },

  loader: {
    width: "45px",
    height: "45px",
    border: "5px solid rgba(255,255,255,0.2)",
    borderTop: "5px solid #fff",
    borderRadius: "50%",
    margin: "0 auto 15px",
    animation: "spin 1s linear infinite",
  },
};

/* Add animation manually */
const styleSheet = document.styleSheets[0];
styleSheet.insertRule(`
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
`, styleSheet.cssRules.length);