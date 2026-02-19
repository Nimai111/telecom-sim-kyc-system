import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(form.username, form.password);
      console.log('✅ Login success:', user);
      console.log('✅ Role:', user.role);

      if (user.role?.toLowerCase() === 'admin') {
        navigate('/admin');
      } else {
        navigate('/customer');
      }
    } catch (err) {
      console.log('❌ Error status:', err.response?.status);
      console.log('❌ Error data:', err.response?.data);
      console.log('❌ Full error:', err.message);

      const msg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.response?.data ||
        err.message ||
        'Login failed';
      setError(String(msg));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.blobTop} />
      <div style={styles.blobBottom} />
      <div style={styles.card}>
        <div style={styles.iconWrapper}>
          <span style={styles.icon}>🔐</span>
        </div>
        <h2 style={styles.title}>Welcome Back</h2>
        <p style={styles.subtitle}>Login to your Telecom account</p>

        {error && <p style={styles.error}>{error}</p>}

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            required
            style={styles.input}
          />
          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
            style={styles.input}
          />
          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p style={styles.link}>
          Don't have an account?{' '}
          <Link to="/register" style={styles.linkText}>Register</Link>
        </p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
    display: "flex", justifyContent: "center", alignItems: "center",
    position: "relative", overflow: "hidden",
    fontFamily: "'Segoe UI', sans-serif"
  },
  blobTop: {
    position: "absolute", top: "-80px", right: "-80px",
    width: "300px", height: "300px", borderRadius: "50%",
    background: "radial-gradient(circle, rgba(124,58,237,0.35), transparent 70%)",
    filter: "blur(40px)"
  },
  blobBottom: {
    position: "absolute", bottom: "-80px", left: "-80px",
    width: "300px", height: "300px", borderRadius: "50%",
    background: "radial-gradient(circle, rgba(99,102,241,0.35), transparent 70%)",
    filter: "blur(40px)"
  },
  card: {
    position: "relative", zIndex: 1,
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(16px)",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: "20px", padding: "50px 60px",
    width: "100%", maxWidth: "400px",
    boxShadow: "0 25px 50px rgba(0,0,0,0.4)",
    textAlign: "center", boxSizing: "border-box"
  },
  iconWrapper: {
    width: "56px", height: "56px", borderRadius: "16px",
    background: "linear-gradient(135deg, #7c3aed, #6366f1)",
    display: "flex", alignItems: "center", justifyContent: "center",
    margin: "0 auto 16px auto",
    boxShadow: "0 8px 20px rgba(124,58,237,0.4)"
  },
  icon: { fontSize: "26px" },
  title: { color: "#ffffff", fontSize: "26px", fontWeight: "700", marginBottom: "6px" },
  subtitle: { color: "rgba(255,255,255,0.5)", fontSize: "13px", marginBottom: "28px" },
  error: { color: "#f87171", fontSize: "13px", marginBottom: "12px" },
  input: {
    display: "block", width: "100%", marginBottom: "14px",
    padding: "12px 16px", borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.15)",
    background: "rgba(255,255,255,0.07)", color: "#ffffff",
    fontSize: "14px", outline: "none", boxSizing: "border-box"
  },
  button: {
    width: "100%", padding: "13px",
    background: "linear-gradient(135deg, #7c3aed, #6366f1)",
    color: "#ffffff", border: "none", borderRadius: "10px",
    fontSize: "15px", fontWeight: "600", cursor: "pointer",
    marginTop: "4px", boxShadow: "0 4px 15px rgba(124,58,237,0.4)"
  },
  link: { color: "rgba(255,255,255,0.5)", fontSize: "13px", marginTop: "20px" },
  linkText: { color: "#a78bfa", textDecoration: "none", fontWeight: "600" }
};

export default Login;