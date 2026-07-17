import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Loader2, Phone, Eye, EyeOff, ArrowRight, ShieldCheck } from 'lucide-react';
import api from '../api';
import bpsPhoto from '../assets/bps-depan.png';
import bpsLogo from '../assets/bps-logo.svg';

function Register() {
  const [useEmail, setUseEmail] = useState(true);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phone.trim();
    const identifier = useEmail ? cleanEmail : cleanPhone;

    if (!identifier || !password || !confirmPassword) {
      setError('Harap isi semua kolom');
      return;
    }

    if (useEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Format email belum valid');
      return;
    }

    if (!useEmail && cleanPhone.replace(/\D/g, '').length < 10) {
      setError('Nomor telepon minimal 10 digit');
      return;
    }

    if (password.length < 6) {
      setError('Password minimal 6 karakter');
      return;
    }

    if (password !== confirmPassword) {
      setError('Password dan konfirmasi password tidak cocok');
      return;
    }
    
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const payload = useEmail
        ? { email: cleanEmail, password }
        : { phone: cleanPhone, password };
      const response = await api.post('/auth/register', payload);
      
      setSuccess(response.data.message || 'Registrasi berhasil! Silakan login.');
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        (err.request ? 'Tidak bisa terhubung ke server backend. Pastikan backend berjalan di port 5000.' : 'Terjadi kesalahan saat registrasi')
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <style>{`
        .register-container {
          min-height: 100vh;
          width: 100vw;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #020617; 
          background-image: radial-gradient(circle at top right, rgba(79, 70, 229, 0.15), transparent 600px), 
                            radial-gradient(circle at bottom left, rgba(168, 85, 247, 0.1), transparent 600px);
          background-attachment: fixed;
          font-family: 'Inter', system-ui, -apple-system, sans-serif;
          color: #f8fafc;
        }

        .register-card {
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(32px);
          -webkit-backdrop-filter: blur(32px);
          border: 1px solid rgba(51, 65, 85, 0.5);
          border-radius: 28px;
          padding: 48px;
          width: 100%;
          max-width: 440px;
          box-shadow: 0 24px 48px -12px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255,255,255,0.1);
          animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .register-header {
          text-align: center;
          margin-bottom: 32px;
        }

        .register-logo {
          width: 80px;
          height: 80px;
          background: transparent;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 16px;
          box-shadow: none;
        }

        .register-header h2 {
          margin: 0 0 8px 0;
          font-size: 1.75rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          background: linear-gradient(to right, #f8fafc, #94a3b8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .register-header p {
          margin: 0;
          color: #94a3b8;
          font-size: 0.95rem;
        }

        .register-form-group {
          margin-bottom: 20px;
          position: relative;
        }

        .register-form-label {
          display: block;
          margin-bottom: 8px;
          font-size: 0.85rem;
          font-weight: 600;
          color: #cbd5e1;
        }

        .register-input-wrapper {
          position: relative;
        }

        .register-input-icon {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          color: #64748b;
          pointer-events: none;
          transition: color 0.3s;
        }

        .register-form-control {
          width: 100%;
          padding: 14px 14px 14px 44px;
          background: rgba(2, 6, 23, 0.5);
          border: 1px solid rgba(51, 65, 85, 0.8);
          border-radius: 12px;
          color: #f8fafc;
          font-family: inherit;
          font-size: 0.95rem;
          transition: all 0.3s;
          box-sizing: border-box;
          box-shadow: inset 0 1px 2px rgba(0,0,0,0.2);
        }

        .register-form-control:focus {
          outline: none;
          border-color: #10b981;
          box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.2), inset 0 1px 2px rgba(0,0,0,0.2);
          background: rgba(15, 23, 42, 0.8);
        }

        .register-form-control:focus + .register-input-icon,
        .register-form-control:not(:placeholder-shown) + .register-input-icon {
          color: #10b981;
        }

        .register-alert {
          padding: 12px;
          border-radius: 12px;
          font-size: 0.85rem;
          margin-bottom: 20px;
          text-align: center;
          font-weight: 500;
        }

        .register-error {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
          color: #f87171;
        }

        .register-success {
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.3);
          color: #34d399;
        }

        .register-btn {
          width: 100%;
          padding: 14px;
          background: linear-gradient(135deg, #10b981, #059669);
          color: white;
          border: none;
          border-radius: 12px;
          font-weight: 700;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.4), inset 0 1px 0 rgba(255,255,255,0.2);
        }

        .register-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(16, 185, 129, 0.5), inset 0 1px 0 rgba(255,255,255,0.2);
          filter: brightness(1.1);
        }

        .register-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .register-footer {
          margin-top: 32px;
          text-align: center;
          font-size: 0.85rem;
          color: #64748b;
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .spin-icon {
          animation: spin 1s linear infinite;
        }

        .register-toggle {
          display: flex;
          background: rgba(2, 6, 23, 0.45);
          border-radius: 14px;
          padding: 4px;
          margin-bottom: 24px;
          border: 1px solid rgba(51, 65, 85, 0.8);
        }

        .register-toggle button {
          flex: 1;
          border: none;
          background: transparent;
          color: #94a3b8;
          min-height: 42px;
          border-radius: 10px;
          font-family: inherit;
          font-size: 0.86rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .register-toggle button.active {
          background: #ffffff;
          color: #0052cc;
          box-shadow: 0 8px 18px rgba(0, 0, 0, 0.18);
        }

        .register-password-toggle {
          position: absolute;
          right: 10px;
          top: 50%;
          transform: translateY(-50%);
          width: 34px;
          height: 34px;
          border: none;
          border-radius: 10px;
          background: transparent;
          color: #64748b;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .register-password-toggle:hover {
          background: rgba(16, 185, 129, 0.1);
          color: #10b981;
        }

        .register-visual,
        .register-form-panel {
          min-height: 100vh;
        }

        .register-container {
          display: grid;
          grid-template-columns: minmax(0, 1.05fr) minmax(420px, 0.95fr);
          align-items: stretch;
          justify-content: stretch;
          background: #f6f8fb;
          color: #172033;
          overflow-x: hidden;
        }

        .register-visual {
          position: relative;
          overflow: hidden;
          isolation: isolate;
          background: #0b1f2a;
        }

        .register-visual img {
          width: 100%;
          height: 100%;
          min-height: 100vh;
          object-fit: cover;
          object-position: 46% center;
          display: block;
        }

        .register-visual::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, rgba(4, 25, 32, 0.76), rgba(4, 25, 32, 0.34), rgba(4, 25, 32, 0.12)),
                      linear-gradient(0deg, rgba(4, 25, 32, 0.84), transparent 56%);
          z-index: 1;
        }

        .register-visual-content {
          position: absolute;
          inset: auto 56px 56px 56px;
          z-index: 2;
          color: #ffffff;
          max-width: 560px;
        }

        .register-visual-content h1 {
          margin: 18px 0 12px;
          color: #ffffff;
          font-size: clamp(2.6rem, 4.5vw, 5rem);
          line-height: 0.98;
          font-weight: 850;
          letter-spacing: 0;
        }

        .register-visual-content p {
          margin: 0;
          color: rgba(255, 255, 255, 0.8);
          font-size: 1rem;
          line-height: 1.7;
        }

        .register-kicker {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          min-height: 36px;
          padding: 0 14px;
          border: 1px solid rgba(255, 255, 255, 0.24);
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.12);
          font-size: 0.76rem;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }

        .register-form-panel {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 48px clamp(28px, 5vw, 64px);
          background: linear-gradient(180deg, #ffffff 0%, #f8fbfd 50%, #eef6f8 100%);
        }

        .register-card {
          max-width: 470px;
          background: rgba(255, 255, 255, 0.94);
          border: 1px solid rgba(203, 213, 225, 0.9);
          color: #0f172a;
          box-shadow: 0 28px 90px rgba(15, 23, 42, 0.13), 0 8px 24px rgba(15, 23, 42, 0.07);
        }

        .register-header {
          text-align: left;
        }

        .register-logo-row {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 20px;
        }

        .register-logo {
          width: 62px;
          height: 62px;
          margin: 0;
          border-radius: 18px;
          background: linear-gradient(180deg, #f7fbff 0%, #edf7ff 100%);
          border: 1px solid #d9e8ff;
          box-shadow: 0 16px 34px rgba(0, 82, 204, 0.13);
          flex-shrink: 0;
        }

        .register-logo img {
          width: 38px;
          height: 48px;
        }

        .register-card-kicker {
          margin: 0 0 5px;
          color: #008c7a;
          font-size: 0.78rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .register-header h2 {
          color: #0f172a;
          background: none;
          -webkit-text-fill-color: initial;
          letter-spacing: 0;
        }

        .register-header p,
        .register-footer {
          color: #64748b;
        }

        .register-toggle {
          background: #edf4f6;
          border-color: #dce8ec;
        }

        .register-form-label {
          color: #263445;
        }

        .register-form-control {
          min-height: 50px;
          padding: 14px 44px 14px 44px;
          background: #ffffff;
          border-color: #d7e0e7;
          color: #0f172a;
          box-shadow: 0 1px 2px rgba(16, 24, 40, 0.05);
        }

        .register-form-control::placeholder {
          color: #98a2b3;
        }

        .register-form-control:focus {
          border-color: #008c7a;
          box-shadow: 0 0 0 4px rgba(0, 140, 122, 0.14), 0 1px 2px rgba(16, 24, 40, 0.05);
          background: #ffffff;
        }

        .register-btn {
          min-height: 50px;
          background: linear-gradient(135deg, #0052cc 0%, #047e8a 54%, #008c7a 100%);
          border-radius: 14px;
          box-shadow: 0 18px 32px rgba(0, 82, 204, 0.22), inset 0 1px 0 rgba(255,255,255,0.22);
        }

        .register-footer {
          padding-top: 20px;
          border-top: 1px solid #e8eef3;
        }

        @media (max-width: 960px) {
          .register-container {
            grid-template-columns: 1fr;
          }

          .register-visual,
          .register-visual img {
            min-height: 34vh;
          }

          .register-visual-content {
            inset: auto 28px 28px 28px;
          }

          .register-form-panel {
            min-height: auto;
            padding: 32px 20px 42px;
          }
        }
      `}</style>

      <section className="register-visual" aria-label="Pendaftaran akun BPS System">
        <img src={bpsPhoto} alt="Area operasional PT. Bintang Plastik Sempurna" />
        <div className="register-visual-content">
          <span className="register-kicker"><ShieldCheck size={15} /> Secure Registration</span>
          <h1>Buat akun BPS System</h1>
          <p>Daftarkan akses baru untuk masuk ke sistem produksi, distribusi, dan administrasi PT. Bintang Plastik Sempurna.</p>
        </div>
      </section>

      <main className="register-form-panel">
      <div className="register-card">
        <div className="register-header">
          <div className="register-logo-row">
            <div className="register-logo">
              <img src={bpsLogo} alt="BPS Logo" style={{ objectFit: 'contain' }} />
            </div>
            <div>
              <p className="register-card-kicker">Create Account</p>
              <h2>Daftar Akun Baru</h2>
            </div>
          </div>
          <p>Bergabung dengan BPS SYSTEM</p>
        </div>

        {error && <div className="register-alert register-error">{error}</div>}
        {success && <div className="register-alert register-success">{success}</div>}

        <form onSubmit={handleRegister}>
          <div className="register-toggle">
            <button 
              type="button" 
              className={useEmail ? 'active' : ''}
              onClick={() => { setUseEmail(true); setPhone(''); setError(''); }}
            >
              Email
            </button>
            <button 
              type="button" 
              className={!useEmail ? 'active' : ''}
              onClick={() => { setUseEmail(false); setEmail(''); setError(''); }}
            >
              No. Telepon
            </button>
          </div>

          <div className="register-form-group">
            <label className="register-form-label">{useEmail ? 'Email' : 'Nomor Telepon'}</label>
            <div className="register-input-wrapper">
              <input 
                type={useEmail ? 'email' : 'text'} 
                inputMode={useEmail ? undefined : 'numeric'}
                className="register-form-control" 
                placeholder={useEmail ? 'admin@example.com' : '081234567890'} 
                value={useEmail ? email : phone}
                onChange={(e) => useEmail ? setEmail(e.target.value) : setPhone(e.target.value)}
              />
              <div className="register-input-icon">
                {useEmail ? <Mail size={18} /> : <Phone size={18} />}
              </div>
            </div>
          </div>

          <div className="register-form-group">
            <label className="register-form-label">Password</label>
            <div className="register-input-wrapper">
              <input 
                type={showPassword ? 'text' : 'password'} 
                className="register-form-control" 
                placeholder="********" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <div className="register-input-icon">
                <Lock size={18} />
              </div>
              <button
                type="button"
                className="register-password-toggle"
                onClick={() => setShowPassword(prev => !prev)}
                aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          <div className="register-form-group">
            <label className="register-form-label">Konfirmasi Password</label>
            <div className="register-input-wrapper">
              <input 
                type={showConfirmPassword ? 'text' : 'password'} 
                className="register-form-control" 
                placeholder="********" 
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              <div className="register-input-icon">
                <Lock size={18} />
              </div>
              <button
                type="button"
                className="register-password-toggle"
                onClick={() => setShowConfirmPassword(prev => !prev)}
                aria-label={showConfirmPassword ? 'Sembunyikan konfirmasi password' : 'Tampilkan konfirmasi password'}
              >
                {showConfirmPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          <button type="submit" className="register-btn" disabled={loading}>
            {loading ? <><Loader2 size={18} className="spin-icon"/> Memproses...</> : <>Daftar Sekarang <ArrowRight size={18} /></>}
          </button>
        </form>

        <div className="register-footer">
          <p style={{ marginBottom: '10px' }}>
            Sudah punya akun? <Link to="/login" style={{ color: '#0052cc', textDecoration: 'none', fontWeight: 'bold' }}>Login di sini</Link>
          </p>
          &copy; {new Date().getFullYear()} PT. Bintang Plastik Sempurna
        </div>
      </div>
      </main>
    </div>
  );
}

export default Register;
