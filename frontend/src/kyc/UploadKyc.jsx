import { useState } from 'react';
import api from '../api/axiosConfig';
import Navbar from '../components/Navbar';

const UploadKyc = () => {
  const [form, setForm] = useState({ simId: '', docType: 'AADHAAR', docNumber: '' });
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const formData = new FormData();
      formData.append('simId', form.simId);
      formData.append('userId', user?.id || 1);
      formData.append('docType', form.docType);
      formData.append('docNumber', form.docNumber);
      formData.append('file', file);

      const response = await api.post('/kyc/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'KYC upload failed');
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
          <div style={styles.iconWrapper}><span style={styles.icon}>📄</span></div>
          <h2 style={styles.title}>Upload KYC</h2>
          <p style={styles.subtitle}>Upload your identity document</p>

          {error && <p style={styles.error}>{error}</p>}

          {result ? (
            <div style={styles.success}>
              <h3 style={{ color: '#34d399', marginBottom: 12 }}>✅ KYC Uploaded!</h3>
              <p style={styles.infoText}><b>KYC ID:</b> {result.id}</p>
              <p style={styles.infoText}><b>Status:</b> {result.status}</p>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, marginTop: 10 }}>
                Waiting for admin verification.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <input
                type="number"
                placeholder="SIM ID"
                value={form.simId}
                onChange={(e) => setForm({ ...form, simId: e.target.value })}
                required
                style={styles.input}
              />
              <select
                value={form.docType}
                onChange={(e) => setForm({ ...form, docType: e.target.value })}
                style={styles.input}
              >
                <option value="AADHAAR">Aadhaar</option>
                <option value="PAN">PAN Card</option>
                <option value="PASSPORT">Passport</option>
                <option value="VOTER_ID">Voter ID</option>
              </select>
              <input
                type="text"
                placeholder="Document Number"
                value={form.docNumber}
                onChange={(e) => setForm({ ...form, docNumber: e.target.value })}
                required
                style={styles.input}
              />
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => setFile(e.target.files[0])}
                required
                style={{ ...styles.input, padding: "8px 16px" }}
              />
              <button type="submit" disabled={loading || !file} style={styles.button}>
                {loading ? 'Uploading...' : 'Upload KYC'}
              </button>
            </form>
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
  iconWrapper: { width: "56px", height: "56px", borderRadius: "16px", background: "linear-gradient(135deg, #11998e, #38ef7d)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px auto", boxShadow: "0 8px 20px rgba(17,153,142,0.4)" },
  icon: { fontSize: "26px" },
  title: { color: "#ffffff", fontSize: "26px", fontWeight: "700", marginBottom: "6px" },
  subtitle: { color: "rgba(255,255,255,0.5)", fontSize: "13px", marginBottom: "28px" },
  error: { color: "#f87171", fontSize: "13px", marginBottom: "12px" },
  input: { display: "block", width: "100%", marginBottom: "14px", padding: "12px 16px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.15)", background: "rgba(255,255,255,0.07)", color: "#ffffff", fontSize: "14px", outline: "none", boxSizing: "border-box" },
  button: { width: "100%", padding: "13px", background: "linear-gradient(135deg, #11998e, #38ef7d)", color: "#ffffff", border: "none", borderRadius: "10px", fontSize: "15px", fontWeight: "600", cursor: "pointer", boxShadow: "0 4px 15px rgba(17,153,142,0.4)" },
  success: { background: "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.2)", borderRadius: "12px", padding: "20px" },
  infoText: { color: "rgba(255,255,255,0.85)", fontSize: "14px", margin: "6px 0" }
};

export default UploadKyc;