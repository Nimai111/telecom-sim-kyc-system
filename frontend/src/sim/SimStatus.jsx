import { useState } from 'react';
import api from '../api/axiosConfig';
import Navbar from '../components/Navbar';

const SimStatus = () => {
  const [simId, setSimId] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const statusColor = {
    PENDING: '#fb923c',
    VERIFIED: '#60a5fa',
    ACTIVE: '#34d399',
    REJECTED: '#f87171'
  };

  const checkStatus = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await api.get(`/sim/status/${simId}`);
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'SIM not found');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.blobTop} />
      <div style={styles.blobBottom} />
      <Navbar />
      <div style={styles.content}>
        <div style={styles.card}>
          <div style={styles.iconWrapper}><span style={styles.icon}>🔍</span></div>
          <h2 style={styles.title}>Check SIM Status</h2>
          <p style={styles.subtitle}>Enter your SIM ID to track status</p>

          {error && <p style={styles.error}>{error}</p>}

          <form onSubmit={checkStatus}>
            <input
              type="number"
              placeholder="Enter SIM ID"
              value={simId}
              onChange={(e) => setSimId(e.target.value)}
              required
              style={styles.input}
            />
            <button type="submit" disabled={loading} style={styles.button}>
              {loading ? 'Checking...' : 'Check Status'}
            </button>
          </form>

          {result && (
            <div style={styles.result}>
              <p style={styles.infoText}><b>SIM ID:</b> {result.id}</p>
              <p style={styles.infoText}><b>Phone:</b> {result.phoneNumber}</p>
              <p style={styles.infoText}><b>Plan:</b> {result.plan}</p>
              <p style={styles.infoText}>
                <b>Status: </b>
                <span style={{ color: statusColor[result.status] || '#fff', fontWeight: 'bold' }}>
                  {result.status}
                </span>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { minHeight: "100vh", background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)", position: "relative", overflow: "hidden", fontFamily: "'Segoe UI', sans-serif" },
  blobTop: { position: "absolute", top: "-80px", right: "-80px", width: "300px", height: "300px", borderRadius: "50%", background: "radial-gradient(circle, rgba(124,58,237,0.35), transparent 70%)", filter: "blur(40px)" },
  blobBottom: { position: "absolute", bottom: "-80px", left: "-80px", width: "300px", height: "300px", borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,0.35), transparent 70%)", filter: "blur(40px)" },
  content: { position: "relative", zIndex: 1, display: "flex", justifyContent: "center", alignItems: "center", minHeight: "calc(100vh - 64px)", padding: "20px" },
  card: { background: "rgba(255,255,255,0.05)", backdropFilter: "blur(16px)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "20px", padding: "50px 60px", width: "100%", maxWidth: "420px", boxShadow: "0 25px 50px rgba(0,0,0,0.4)", textAlign: "center", boxSizing: "border-box" },
  iconWrapper: { width: "56px", height: "56px", borderRadius: "16px", background: "linear-gradient(135deg, #8e2de2, #4a00e0)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px auto", boxShadow: "0 8px 20px rgba(142,45,226,0.4)" },
  icon: { fontSize: "26px" },
  title: { color: "#ffffff", fontSize: "26px", fontWeight: "700", marginBottom: "6px" },
  subtitle: { color: "rgba(255,255,255,0.5)", fontSize: "13px", marginBottom: "28px" },
  error: { color: "#f87171", fontSize: "13px", marginBottom: "12px" },
  input: { display: "block", width: "100%", marginBottom: "14px", padding: "12px 16px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.15)", background: "rgba(255,255,255,0.07)", color: "#ffffff", fontSize: "14px", outline: "none", boxSizing: "border-box" },
  button: { width: "100%", padding: "13px", background: "linear-gradient(135deg, #8e2de2, #4a00e0)", color: "#ffffff", border: "none", borderRadius: "10px", fontSize: "15px", fontWeight: "600", cursor: "pointer", boxShadow: "0 4px 15px rgba(142,45,226,0.4)", marginBottom: "16px" },
  result: { background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", padding: "20px", textAlign: "left", marginTop: "8px" },
  infoText: { color: "rgba(255,255,255,0.85)", fontSize: "14px", margin: "8px 0" }
};

export default SimStatus;