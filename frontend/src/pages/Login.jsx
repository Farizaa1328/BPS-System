import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Loader2, Phone, MessageCircle, ShieldCheck, ArrowRight, Eye, EyeOff, Clock3, Ban } from 'lucide-react';
import api from '../api';
import bpsPhoto from '../assets/bps-depan.png';
import bpsLogo from '../assets/bps-logo-new.png';
import { buildAdminWhatsappUrl } from '../utils/contactAdmin';
import { recordLoginHistory } from '../utils/loginHistory';

function Login() {
  const [useEmail, setUseEmail] = useState(true);
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showSecurityInfo, setShowSecurityInfo] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [accountStatus, setAccountStatus] = useState(null);
  const navigate = useNavigate();

  const adminWhatsappUrl = buildAdminWhatsappUrl({ email: identifier });

  const handleLogin = async (e) => {
    e.preventDefault();
    const cleanIdentifier = identifier.trim();
    if (!cleanIdentifier || !password) {
      setError('Harap isi semua kolom');
      return;
    }
    
    setLoading(true);
    setError('');
    setAccountStatus(null);

    try {
      const payload = { password };
      if (useEmail) {
        payload.email = cleanIdentifier;
      } else {
        payload.phone = cleanIdentifier;
      }

      const response = await api.post('/auth/login', payload);
      
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        if (useEmail) {
          localStorage.setItem('userEmail', identifier);
        } else {
          localStorage.removeItem('userEmail');
        }
        try {
          const base64Url = response.data.token.split('.')[1];
          const decoded = JSON.parse(atob(base64Url.replace(/-/g, '+').replace(/_/g, '/')));
          localStorage.setItem('role', decoded.role || '');
          recordLoginHistory({ email: decoded.email || cleanIdentifier, role: decoded.role || '' });
        } catch {
          recordLoginHistory({ email: cleanIdentifier, role: '' });
        }
        // Optionally store user details
        navigate('/');
      }
    } catch (err) {
      const status = err.response?.data?.status;
      if (status === 'pending' || status === 'blocked') {
        setAccountStatus(status);
        return;
      }
      setError(
        err.response?.data?.message ||
        (err.request ? 'Tidak bisa terhubung ke server backend. Pastikan backend berjalan di port 5000.' : 'Terjadi kesalahan saat login')
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <style>{`
        .login-container {
          min-height: 100vh;
          width: 100vw;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
          background-attachment: fixed;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
          color: #f8fafc;
          position: relative;
          overflow: hidden;
        }

        .login-container::before {
          content: '';
          position: fixed;
          top: -50%;
          right: -10%;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(79, 70, 229, 0.1) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
          z-index: 0;
        }

        .login-container::after {
          content: '';
          position: fixed;
          bottom: -50%;
          left: -10%;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(99, 102, 241, 0.08) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
          z-index: 0;
        }

        .login-card {
          background: rgba(15, 23, 42, 0.85);
          backdrop-filter: blur(40px);
          -webkit-backdrop-filter: blur(40px);
          border: 1px solid rgba(51, 65, 85, 0.6);
          border-radius: 20px;
          padding: 56px 48px;
          width: 100%;
          max-width: 420px;
          box-shadow: 0 20px 60px -12px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255,255,255,0.08);
          animation: slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1);
          position: relative;
          z-index: 1;
        }

        .login-header {
          text-align: center;
          margin-bottom: 40px;
        }

        .login-logo {
          width: 70px;
          height: 70px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
          filter: drop-shadow(0 8px 16px rgba(79, 70, 229, 0.25));
        }

        .login-header h2 {
          margin: 0 0 6px 0;
          font-size: 2rem;
          font-weight: 700;
          letter-spacing: -0.03em;
          color: #f8fafc;
        }

        .login-header p {
          margin: 0;
          color: #cbd5e1;
          font-size: 0.9rem;
          font-weight: 400;
        }

        .login-toggle {
          display: flex;
          background: rgba(2, 6, 23, 0.4);
          border-radius: 10px;
          padding: 3px;
          margin-bottom: 28px;
          border: 1px solid rgba(51, 65, 85, 0.5);
        }

        .login-toggle button {
          flex: 1;
          background: transparent;
          border: none;
          color: #94a3b8;
          padding: 10px 0;
          font-weight: 500;
          font-size: 0.85rem;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .login-toggle button.active {
          background: linear-gradient(135deg, #4f46e5, #6366f1);
          color: #ffffff;
          box-shadow: 0 4px 12px rgba(79, 70, 229, 0.3);
        }

        .login-form-group {
          margin-bottom: 24px;
          position: relative;
        }

        .login-form-label {
          display: block;
          margin-bottom: 8px;
          font-size: 0.85rem;
          font-weight: 600;
          color: #cbd5e1;
          letter-spacing: 0.02em;
        }

        .login-input-wrapper {
          position: relative;
        }

        .login-input-icon {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          color: #64748b;
          pointer-events: none;
          transition: color 0.3s;
        }

        .login-form-control {
          width: 100%;
          padding: 12px 14px 12px 44px;
          background: rgba(2, 6, 23, 0.5);
          border: 1px solid rgba(51, 65, 85, 0.8);
          border-radius: 10px;
          color: #f8fafc;
          font-family: inherit;
          font-size: 0.95rem;
          transition: all 0.3s ease;
          box-sizing: border-box;
        }

        .login-form-control:focus {
          outline: none;
          border-color: #4f46e5;
          box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.15), inset 0 1px 2px rgba(0,0,0,0.2);
          background: rgba(15, 23, 42, 0.7);
        }

        .login-form-control:focus + .login-input-icon,
        .login-form-control:not(:placeholder-shown) + .login-input-icon {
          color: #4f46e5;
        }

        .login-error {
          background: rgba(239, 68, 68, 0.15);
          border: 1px solid rgba(239, 68, 68, 0.4);
          color: #fca5a5;
          padding: 12px 14px;
          border-radius: 10px;
          font-size: 0.85rem;
          margin-bottom: 24px;
          text-align: center;
          font-weight: 500;
        }

        .login-btn {
          width: 100%;
          padding: 12px;
          background: linear-gradient(135deg, #4f46e5, #6366f1);
          color: white;
          border: none;
          border-radius: 10px;
          font-weight: 600;
          font-size: 0.95rem;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          box-shadow: 0 8px 16px rgba(79, 70, 229, 0.4), inset 0 1px 0 rgba(255,255,255,0.15);
          letter-spacing: 0.02em;
        }

        .login-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 12px 24px rgba(79, 70, 229, 0.5), inset 0 1px 0 rgba(255,255,255,0.15);
          filter: brightness(1.08);
        }

        .login-btn:active:not(:disabled) {
          transform: translateY(0);
          box-shadow: 0 4px 12px rgba(79, 70, 229, 0.4), inset 0 1px 0 rgba(255,255,255,0.15);
        }

        .login-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .login-footer {
          margin-top: 28px;
          text-align: center;
          font-size: 0.8rem;
          color: #64748b;
          line-height: 1.6;
        }

        .contact-admin-btn {
          width: 100%;
          padding: 12px;
          background: linear-gradient(135deg, #25d366, #20ba58);
          color: white;
          border: none;
          border-radius: 10px;
          font-weight: 600;
          font-size: 0.95rem;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          box-shadow: 0 8px 16px rgba(37, 211, 102, 0.3), inset 0 1px 0 rgba(255,255,255,0.15);
          letter-spacing: 0.02em;
          text-decoration: none;
          margin-bottom: 24px;
        }

        .contact-admin-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 24px rgba(37, 211, 102, 0.4), inset 0 1px 0 rgba(255,255,255,0.15);
          filter: brightness(1.08);
        }

        .contact-admin-btn:active {
          transform: translateY(0);
          box-shadow: 0 4px 12px rgba(37, 211, 102, 0.3), inset 0 1px 0 rgba(255,255,255,0.15);
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(40px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .spin-icon {
          animation: spin 1s linear infinite;
        }

        @media (max-width: 480px) {
          .login-card {
            padding: 40px 28px;
            border-radius: 16px;
          }

          .login-header h2 {
            font-size: 1.5rem;
          }

          .login-header p {
            font-size: 0.85rem;
          }

          .login-logo {
            width: 60px;
            height: 60px;
          }
        }

        .login-container {
          display: grid;
          grid-template-columns: minmax(0, 1.05fr) minmax(420px, 0.95fr);
          align-items: stretch;
          justify-content: stretch;
          background: #f6f8fb;
          color: #172033;
          overflow-x: hidden;
        }

        .login-container::before,
        .login-container::after {
          display: none;
        }

        .login-visual {
          position: relative;
          min-height: 100vh;
          overflow: hidden;
          isolation: isolate;
          background: #0b1f2a;
        }

        .login-visual img {
          width: 100%;
          height: 100%;
          min-height: 100vh;
          object-fit: cover;
          object-position: 44% center;
          display: block;
          transform: scale(1.02);
        }

        .login-visual::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, rgba(5, 18, 25, 0.68) 0%, rgba(5, 18, 25, 0.28) 52%, rgba(5, 18, 25, 0.08) 100%),
                      linear-gradient(0deg, rgba(5, 18, 25, 0.78) 0%, transparent 42%);
          pointer-events: none;
          z-index: 1;
        }

        .login-visual-content {
          position: absolute;
          inset: auto 56px 56px 56px;
          z-index: 2;
          color: #ffffff;
          max-width: 560px;
        }

        .login-kicker {
          display: inline-flex;
          align-items: center;
          min-height: 34px;
          padding: 0 14px;
          border: 1px solid rgba(255, 255, 255, 0.28);
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .login-visual-content h1 {
          margin: 20px 0 12px;
          color: #ffffff;
          font-size: clamp(2.2rem, 4vw, 4.4rem);
          line-height: 1;
          font-weight: 800;
          letter-spacing: 0;
          text-shadow: 0 18px 44px rgba(0, 0, 0, 0.35);
        }

        .login-visual-content p {
          margin: 0;
          max-width: 480px;
          color: rgba(255, 255, 255, 0.82);
          font-size: 1rem;
          line-height: 1.7;
          text-shadow: 0 12px 28px rgba(0, 0, 0, 0.36);
        }

        .login-form-panel {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 48px;
          background: linear-gradient(180deg, #ffffff 0%, #f7fafc 100%);
        }

        .login-card {
          background: #ffffff;
          border: 1px solid #e5eaf0;
          border-radius: 24px;
          padding: 46px;
          max-width: 460px;
          box-shadow: 0 28px 80px rgba(24, 39, 75, 0.12), 0 8px 24px rgba(24, 39, 75, 0.08);
        }

        .login-logo {
          width: 76px;
          height: 76px;
          border-radius: 18px;
          background: #f3f8ff;
          border: 1px solid #d9e8ff;
          box-shadow: 0 14px 28px rgba(0, 82, 204, 0.12);
          filter: none;
        }

        .login-logo img {
          width: 48px;
          height: 58px;
          object-fit: contain;
        }

        .login-header h2 {
          color: #101828;
          font-weight: 800;
          letter-spacing: 0;
        }

        .login-header p,
        .login-footer {
          color: #667085;
        }

        .login-toggle {
          background: #eef4f7;
          border: 1px solid #dde7ec;
          border-radius: 12px;
          padding: 4px;
        }

        .login-toggle button {
          color: #667085;
          font-weight: 700;
          border-radius: 9px;
        }

        .login-toggle button.active {
          background: #ffffff;
          color: #0052cc;
          box-shadow: 0 8px 18px rgba(16, 24, 40, 0.08);
        }

        .login-form-label {
          color: #344054;
          letter-spacing: 0;
        }

        .login-input-icon {
          color: #98a2b3;
        }

        .login-form-control {
          padding: 13px 14px 13px 44px;
          background: #ffffff;
          border: 1px solid #d0d5dd;
          border-radius: 12px;
          color: #101828;
          box-shadow: 0 1px 2px rgba(16, 24, 40, 0.05);
        }

        .login-form-control::placeholder {
          color: #98a2b3;
        }

        .login-form-control:focus {
          border-color: #008c7a;
          box-shadow: 0 0 0 4px rgba(0, 140, 122, 0.14), 0 1px 2px rgba(16, 24, 40, 0.05);
          background: #ffffff;
        }

        .login-form-control:focus + .login-input-icon,
        .login-form-control:not(:placeholder-shown) + .login-input-icon {
          color: #008c7a;
        }

        .login-error {
          background: #fff1f1;
          border: 1px solid #ffd0d0;
          color: #b42318;
          border-radius: 12px;
        }

        .login-btn {
          padding: 13px;
          background: linear-gradient(135deg, #0052cc, #008c7a);
          border-radius: 12px;
          font-weight: 700;
          box-shadow: 0 14px 24px rgba(0, 82, 204, 0.24), inset 0 1px 0 rgba(255,255,255,0.2);
          letter-spacing: 0;
        }

        .login-btn:hover:not(:disabled) {
          box-shadow: 0 18px 30px rgba(0, 82, 204, 0.28), inset 0 1px 0 rgba(255,255,255,0.2);
        }

        .contact-admin-btn {
          border-radius: 12px;
          font-weight: 700;
          box-shadow: 0 12px 22px rgba(37, 211, 102, 0.22), inset 0 1px 0 rgba(255,255,255,0.18);
          letter-spacing: 0;
          margin: 22px 0 0;
        }

        @media (max-width: 960px) {
          .login-container {
            grid-template-columns: 1fr;
          }

          .login-visual {
            min-height: 38vh;
          }

          .login-visual img {
            min-height: 38vh;
            object-position: center center;
          }

          .login-visual-content {
            inset: auto 28px 28px 28px;
          }

          .login-visual-content h1 {
            font-size: clamp(2rem, 9vw, 3.2rem);
          }

          .login-visual-content p {
            font-size: 0.92rem;
          }

          .login-form-panel {
            min-height: auto;
            padding: 32px 20px 42px;
          }
        }

        @media (max-width: 520px) {
          .login-card {
            padding: 34px 22px;
            border-radius: 18px;
          }

          .login-logo {
            width: 64px;
            height: 64px;
          }

          .login-logo img {
            width: 40px;
            height: 48px;
          }

          .login-toggle button {
            font-size: 0.8rem;
          }
        }

        .login-container {
          grid-template-columns: minmax(0, 1.1fr) minmax(460px, 0.9fr);
          background: #f3f7fb;
          font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
        }

        .login-visual {
          min-height: 100vh;
        }

        .login-visual img {
          object-position: 46% center;
          filter: saturate(1.04) contrast(1.02);
        }

        .login-visual::after {
          background: linear-gradient(90deg, rgba(4, 25, 32, 0.76) 0%, rgba(4, 25, 32, 0.46) 48%, rgba(4, 25, 32, 0.14) 100%),
                      linear-gradient(0deg, rgba(4, 25, 32, 0.86) 0%, rgba(4, 25, 32, 0.08) 58%, rgba(4, 25, 32, 0.46) 100%);
        }

        .login-brandbar {
          position: absolute;
          top: 34px;
          left: 42px;
          right: 42px;
          z-index: 3;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          color: #ffffff;
        }

        .login-brandmark {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
        }

        .login-brand-icon {
          width: 44px;
          height: 44px;
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.94);
          border: 1px solid rgba(255, 255, 255, 0.26);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 16px 42px rgba(0, 0, 0, 0.24);
          flex-shrink: 0;
        }

        .login-brand-icon img {
          width: 24px;
          height: 30px;
          min-height: 0;
          object-fit: contain;
          transform: none;
          filter: none;
        }

        .login-brand-title {
          display: block;
          font-size: 0.96rem;
          font-weight: 800;
          line-height: 1.1;
          letter-spacing: 0;
          white-space: nowrap;
        }

        .login-brand-subtitle {
          display: block;
          margin-top: 3px;
          color: rgba(255, 255, 255, 0.68);
          font-size: 0.76rem;
          font-weight: 600;
        }

        .login-status-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          min-height: 38px;
          padding: 0 14px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.12);
          border: 1px solid rgba(255, 255, 255, 0.24);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          color: rgba(255, 255, 255, 0.9);
          font-size: 0.78rem;
          font-weight: 700;
          white-space: nowrap;
          font-family: inherit;
          cursor: pointer;
          transition: all 0.22s ease;
        }

        .login-status-pill:hover,
        .login-status-pill:focus-visible {
          background: rgba(255, 255, 255, 0.2);
          border-color: rgba(255, 255, 255, 0.42);
          box-shadow: 0 16px 34px rgba(0, 0, 0, 0.18);
          outline: none;
          transform: translateY(-1px);
        }

        .login-security-popover {
          position: absolute;
          top: 50px;
          right: 0;
          width: min(320px, calc(100vw - 56px));
          padding: 16px;
          border-radius: 18px;
          background: rgba(7, 22, 30, 0.78);
          border: 1px solid rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(22px);
          -webkit-backdrop-filter: blur(22px);
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.28);
          color: #ffffff;
          animation: securityPop 0.22s ease-out;
        }

        .login-security-popover h3 {
          margin: 0 0 8px;
          font-size: 0.94rem;
          font-weight: 800;
          letter-spacing: 0;
        }

        .login-security-popover p {
          margin: 0;
          color: rgba(255, 255, 255, 0.74);
          font-size: 0.78rem;
          line-height: 1.55;
        }

        .login-security-list {
          display: grid;
          gap: 8px;
          margin-top: 12px;
        }

        .login-security-item {
          display: flex;
          align-items: center;
          gap: 8px;
          color: rgba(255, 255, 255, 0.86);
          font-size: 0.78rem;
          font-weight: 700;
        }

        .login-security-dot {
          width: 8px;
          height: 8px;
          border-radius: 999px;
          background: #34d399;
          box-shadow: 0 0 0 4px rgba(52, 211, 153, 0.14);
          flex-shrink: 0;
        }

        @keyframes securityPop {
          from { opacity: 0; transform: translateY(-8px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .login-visual-content {
          inset: auto 58px 58px 58px;
          max-width: 640px;
        }

        .login-kicker {
          min-height: 36px;
          padding: 0 15px;
          border-color: rgba(255, 255, 255, 0.24);
          background: rgba(255, 255, 255, 0.1);
          font-size: 0.74rem;
        }

        .login-visual-content h1 {
          margin: 22px 0 14px;
          font-size: clamp(3rem, 5vw, 5.8rem);
          line-height: 0.94;
          max-width: 620px;
        }

        .login-visual-content p {
          max-width: 560px;
          color: rgba(255, 255, 255, 0.8);
          font-size: 1.04rem;
        }

        .login-metrics {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
          width: min(100%, 560px);
          margin-top: 30px;
        }

        .login-metric {
          min-height: 86px;
          padding: 16px;
          border-radius: 18px;
          background: rgba(255, 255, 255, 0.12);
          border: 1px solid rgba(255, 255, 255, 0.18);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          box-shadow: 0 20px 46px rgba(0, 0, 0, 0.18);
        }

        .login-metric strong {
          display: block;
          color: #ffffff;
          font-size: 1.1rem;
          font-weight: 800;
          line-height: 1.2;
        }

        .login-metric span {
          display: block;
          margin-top: 6px;
          color: rgba(255, 255, 255, 0.66);
          font-size: 0.76rem;
          font-weight: 700;
          line-height: 1.35;
        }

        .login-form-panel {
          position: relative;
          padding: 48px clamp(36px, 5vw, 72px);
          background: linear-gradient(180deg, #ffffff 0%, #f8fbfd 46%, #eef6f8 100%);
        }

        .login-form-panel::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: linear-gradient(rgba(15, 23, 42, 0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(15, 23, 42, 0.035) 1px, transparent 1px);
          background-size: 36px 36px;
          mask-image: linear-gradient(180deg, rgba(0,0,0,0.6), transparent 72%);
          pointer-events: none;
        }

        .login-card {
          z-index: 1;
          max-width: 472px;
          padding: 42px;
          border-radius: 28px;
          border: 1px solid rgba(203, 213, 225, 0.9);
          background: rgba(255, 255, 255, 0.92);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          box-shadow: 0 28px 90px rgba(15, 23, 42, 0.13), 0 8px 24px rgba(15, 23, 42, 0.07), inset 0 1px 0 rgba(255, 255, 255, 0.9);
        }

        .login-header {
          margin-bottom: 30px;
          text-align: left;
        }

        .login-logo-row {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 24px;
        }

        .login-logo {
          width: 62px;
          height: 62px;
          margin: 0;
          border-radius: 18px;
          background: linear-gradient(180deg, #f7fbff 0%, #edf7ff 100%);
          border: 1px solid #d9e8ff;
          box-shadow: 0 16px 34px rgba(0, 82, 204, 0.13);
          flex-shrink: 0;
        }

        .login-logo img {
          width: 38px;
          height: 48px;
        }

        .login-card-kicker {
          margin: 0 0 5px;
          color: #008c7a;
          font-size: 0.78rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .login-header h2 {
          margin-bottom: 8px;
          color: #0f172a;
          font-size: 2rem;
          line-height: 1.12;
        }

        .login-header p {
          color: #64748b;
          font-size: 0.94rem;
          line-height: 1.6;
        }

        .login-toggle {
          margin-bottom: 24px;
          padding: 5px;
          border-radius: 16px;
          background: #edf4f6;
          border-color: #dce8ec;
        }

        .login-toggle button {
          min-height: 42px;
          border-radius: 12px;
          font-size: 0.86rem;
        }

        .login-toggle button.active {
          color: #0052cc;
          box-shadow: 0 10px 24px rgba(15, 23, 42, 0.1);
        }

        .login-form-group {
          margin-bottom: 20px;
        }

        .login-form-label {
          margin-bottom: 9px;
          color: #263445;
          font-size: 0.84rem;
          font-weight: 750;
        }

        .login-form-control {
          min-height: 50px;
          padding: 14px 46px 14px 46px;
          border-radius: 14px;
          border-color: #d7e0e7;
          color: #0f172a;
          font-size: 0.95rem;
        }

        .login-input-icon {
          left: 16px;
        }

        .password-toggle {
          position: absolute;
          right: 10px;
          top: 50%;
          transform: translateY(-50%);
          width: 34px;
          height: 34px;
          border: none;
          border-radius: 10px;
          background: transparent;
          color: #94a3b8;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .password-toggle:hover {
          background: #eef6f7;
          color: #008c7a;
        }

        .login-error {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 44px;
          margin-bottom: 20px;
          font-size: 0.84rem;
        }

        .login-btn,
        .contact-admin-btn {
          min-height: 50px;
          border-radius: 14px;
        }

        .login-btn {
          margin-top: 4px;
          background: linear-gradient(135deg, #0052cc 0%, #047e8a 54%, #008c7a 100%);
          box-shadow: 0 18px 32px rgba(0, 82, 204, 0.22), inset 0 1px 0 rgba(255,255,255,0.22);
        }

        .login-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 22px 40px rgba(0, 82, 204, 0.28), inset 0 1px 0 rgba(255,255,255,0.22);
        }

        .login-btn svg:not(.spin-icon) {
          transition: transform 0.2s ease;
        }

        .login-btn:hover:not(:disabled) svg:not(.spin-icon) {
          transform: translateX(2px);
        }

        .contact-admin-btn {
          margin-top: 16px;
          background: #ffffff;
          color: #128c47;
          border: 1px solid #b9ebcb;
          box-shadow: 0 10px 22px rgba(18, 140, 71, 0.08);
        }

        .contact-admin-btn:hover {
          background: #effcf4;
          box-shadow: 0 14px 26px rgba(18, 140, 71, 0.12);
        }

        .login-footer {
          margin-top: 24px;
          padding-top: 22px;
          border-top: 1px solid #e8eef3;
          color: #64748b;
        }

        @media (max-width: 1040px) {
          .login-container {
            grid-template-columns: 1fr;
          }

          .login-brandbar {
            left: 28px;
            right: 28px;
          }

          .login-visual {
            min-height: 44vh;
          }

          .login-visual img {
            min-height: 44vh;
          }

          .login-visual-content {
            inset: auto 28px 28px 28px;
          }

          .login-metrics {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            margin-top: 22px;
          }

          .login-form-panel {
            min-height: auto;
            padding: 34px 20px 46px;
          }
        }

        @media (max-width: 640px) {
          .login-brandbar {
            top: 20px;
            left: 18px;
            right: 18px;
          }

          .login-status-pill,
          .login-brand-subtitle,
          .login-metrics {
            display: none;
          }

          .login-brand-title {
            font-size: 0.9rem;
          }

          .login-visual {
            min-height: 36vh;
          }

          .login-visual img {
            min-height: 36vh;
          }

          .login-visual-content h1 {
            font-size: clamp(2.1rem, 12vw, 3.2rem);
          }

          .login-visual-content p {
            font-size: 0.9rem;
            line-height: 1.55;
          }

          .login-card {
            padding: 28px 20px;
            border-radius: 22px;
          }

          .login-logo-row {
            margin-bottom: 18px;
          }

          .login-header h2 {
            font-size: 1.62rem;
          }
        }

        .login-form-panel {
          overflow: hidden;
          background: #06171f;
          isolation: isolate;
        }

        .login-form-panel::before {
          content: '';
          position: absolute;
          inset: -34px;
          background-image: var(--login-bg-image);
          background-size: cover;
          background-position: 58% center;
          filter: blur(22px) saturate(1.18) contrast(1.08);
          transform: scale(1.08);
          opacity: 0.58;
          mask-image: none;
          pointer-events: none;
          z-index: 0;
        }

        .login-form-panel::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(3, 18, 26, 0.76) 0%, rgba(5, 34, 45, 0.58) 48%, rgba(0, 82, 204, 0.34) 100%),
                      radial-gradient(circle at 20% 12%, rgba(0, 140, 122, 0.35), transparent 34%),
                      radial-gradient(circle at 90% 84%, rgba(255, 255, 255, 0.16), transparent 30%);
          pointer-events: none;
          z-index: 0;
        }

        .login-card {
          position: relative;
          z-index: 1;
          border: 1px solid rgba(255, 255, 255, 0.34);
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.84) 0%, rgba(247, 252, 255, 0.7) 100%);
          backdrop-filter: blur(30px) saturate(1.18);
          -webkit-backdrop-filter: blur(30px) saturate(1.18);
          box-shadow: 0 32px 90px rgba(0, 0, 0, 0.34), 0 10px 26px rgba(0, 82, 204, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.86);
        }

        .login-card::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background: linear-gradient(135deg, rgba(255,255,255,0.42), rgba(255,255,255,0.08));
          pointer-events: none;
        }

        .login-card > * {
          position: relative;
          z-index: 1;
        }

        .login-logo {
          background: rgba(255, 255, 255, 0.78);
          border-color: rgba(255, 255, 255, 0.58);
          box-shadow: 0 16px 34px rgba(0, 82, 204, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.9);
        }

        .login-toggle {
          background: rgba(255, 255, 255, 0.48);
          border-color: rgba(255, 255, 255, 0.56);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.38);
        }

        .login-toggle button.active {
          background: rgba(255, 255, 255, 0.9);
        }

        .login-form-control {
          background: rgba(255, 255, 255, 0.74);
          border-color: rgba(255, 255, 255, 0.62);
          box-shadow: 0 10px 22px rgba(15, 23, 42, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.72);
        }

        .login-form-control:focus {
          background: rgba(255, 255, 255, 0.92);
          border-color: rgba(0, 140, 122, 0.65);
          box-shadow: 0 0 0 4px rgba(0, 140, 122, 0.15), 0 12px 26px rgba(15, 23, 42, 0.08);
        }

        .contact-admin-btn {
          background: rgba(255, 255, 255, 0.68);
          border-color: rgba(185, 235, 203, 0.72);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
        }

        .contact-admin-btn:hover {
          background: rgba(239, 252, 244, 0.86);
        }

        .login-footer {
          border-top-color: rgba(226, 232, 240, 0.76);
        }

        @media (max-width: 1040px) {
          .login-form-panel::before {
            background-position: center center;
          }
        }

        .login-brand-icon {
          width: 52px;
          height: 52px;
          border-radius: 16px;
          padding: 0;
          overflow: hidden;
        }

        .login-brand-icon img {
          width: auto;
          height: 48px;
          min-height: 0;
          object-fit: contain;
          object-position: center;
          transform: none;
        }

        .login-logo {
          width: 78px;
          height: 78px;
          border-radius: 22px;
          padding: 0;
          overflow: hidden;
        }

        .login-logo img {
          width: auto;
          height: 74px;
          object-fit: contain;
          object-position: center;
          transform: none;
        }

        @media (max-width: 640px) {
          .login-brand-icon {
            width: 46px;
            height: 46px;
            padding: 0;
          }

          .login-brand-icon img {
            height: 43px;
          }

          .login-logo {
            width: 68px;
            height: 68px;
            padding: 0;
          }

          .login-logo img {
            height: 64px;
          }
        }

        /* Dashboard-aligned login refresh */
        .login-container {
          --login-primary: #4f46e5;
          --login-primary-hover: #6366f1;
          --login-blue: #3b82f6;
          --login-success: #10b981;
          --login-strong: #0f172a;
          --login-main: #334155;
          --login-muted: #64748b;
          --login-soft: #f1f5f9;
          --login-line: rgba(203, 213, 225, 0.72);
          min-height: 100vh;
          grid-template-columns: minmax(0, 1.08fr) minmax(430px, 0.92fr);
          background: #f1f5f9;
          color: var(--login-main);
          letter-spacing: 0;
        }

        .login-visual {
          background: #0f172a;
        }

        .login-visual img {
          object-position: 47% center;
          filter: saturate(1.02) contrast(1.03);
        }

        .login-visual::after {
          background: linear-gradient(90deg, rgba(15, 23, 42, 0.82) 0%, rgba(30, 41, 59, 0.56) 48%, rgba(79, 70, 229, 0.12) 100%),
                      linear-gradient(0deg, rgba(15, 23, 42, 0.82) 0%, rgba(15, 23, 42, 0.18) 58%, rgba(15, 23, 42, 0.36) 100%);
        }

        .login-brandbar {
          top: 30px;
          left: 36px;
          right: 36px;
        }

        .login-brand-icon,
        .login-status-pill,
        .login-kicker,
        .login-metric {
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(15, 23, 42, 0.54);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          box-shadow: 0 18px 40px rgba(2, 6, 23, 0.24);
        }

        .login-brand-icon {
          width: 50px;
          height: 50px;
          background: rgba(255, 255, 255, 0.94);
          border-color: rgba(255, 255, 255, 0.48);
        }

        .login-brand-icon img {
          height: 46px;
        }

        .login-brand-title {
          color: #ffffff;
          font-size: 0.98rem;
          font-weight: 850;
        }

        .login-brand-subtitle {
          color: rgba(226, 232, 240, 0.78);
          font-weight: 650;
        }

        .login-status-pill {
          color: #e0e7ff;
          min-height: 40px;
          font-weight: 750;
        }

        .login-status-pill:hover {
          background: rgba(79, 70, 229, 0.28);
          border-color: rgba(129, 140, 248, 0.44);
        }

        .login-security-popover {
          border: 1px solid rgba(226, 232, 240, 0.28);
          background: rgba(15, 23, 42, 0.92);
          box-shadow: 0 24px 70px rgba(2, 6, 23, 0.46);
        }

        .login-security-popover h3 {
          color: #ffffff;
        }

        .login-security-popover p,
        .login-security-item {
          color: #cbd5e1;
        }

        .login-security-dot {
          background: var(--login-success);
        }

        .login-visual-content {
          inset: auto 56px 54px 56px;
        }

        .login-kicker {
          min-height: 36px;
          color: #e0e7ff;
          border-radius: 999px;
          letter-spacing: 0.08em;
        }

        .login-visual-content h1 {
          margin: 20px 0 14px;
          color: #ffffff;
          font-size: clamp(3rem, 5vw, 5.4rem);
          line-height: 0.96;
          font-weight: 900;
          letter-spacing: 0;
          text-shadow: 0 20px 50px rgba(2, 6, 23, 0.42);
        }

        .login-visual-content p {
          max-width: 570px;
          color: rgba(226, 232, 240, 0.86);
          font-size: 1.04rem;
          line-height: 1.7;
        }

        .login-metrics {
          gap: 14px;
          margin-top: 30px;
        }

        .login-metric {
          min-height: 88px;
          border-radius: 20px;
        }

        .login-metric strong {
          color: #ffffff;
        }

        .login-metric span {
          color: rgba(226, 232, 240, 0.72);
        }

        .login-form-panel {
          min-height: 100vh;
          padding: 48px clamp(34px, 5vw, 68px);
          background: #0f172a;
          overflow: hidden;
          isolation: isolate;
        }

        .login-form-panel::before {
          inset: -34px;
          background-image: var(--login-bg-image);
          background-size: cover;
          background-position: 58% center;
          filter: blur(24px) saturate(1.12) contrast(1.08);
          transform: scale(1.08);
          opacity: 1;
          mask-image: none;
          z-index: 0;
        }

        .login-form-panel::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(15, 23, 42, 0.82) 0%, rgba(30, 41, 59, 0.72) 46%, rgba(79, 70, 229, 0.44) 100%),
                      linear-gradient(180deg, rgba(15, 23, 42, 0.36) 0%, rgba(2, 6, 23, 0.52) 100%);
          pointer-events: none;
          z-index: 0;
        }

        .login-card {
          width: min(100%, 472px);
          max-width: 472px;
          padding: 42px;
          border-radius: 24px;
          border: 1px solid rgba(255, 255, 255, 0.26);
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.86) 0%, rgba(248, 250, 252, 0.72) 100%);
          backdrop-filter: blur(30px) saturate(1.18);
          -webkit-backdrop-filter: blur(30px) saturate(1.18);
          box-shadow: 0 30px 90px rgba(2, 6, 23, 0.34), 0 10px 28px rgba(79, 70, 229, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.9);
        }

        .login-card::before {
          background: linear-gradient(180deg, rgba(255,255,255,0.42), rgba(255,255,255,0));
        }

        .login-header {
          margin-bottom: 28px;
          text-align: left;
        }

        .login-logo-row {
          gap: 14px;
          margin-bottom: 22px;
        }

        .login-logo {
          width: 72px;
          height: 72px;
          border-radius: 20px;
          background: #ffffff;
          border: 1px solid rgba(226, 232, 240, 0.95);
          box-shadow: 0 16px 34px rgba(79, 70, 229, 0.16), inset 0 1px 0 rgba(255,255,255,0.92);
        }

        .login-logo img {
          height: 68px;
        }

        .login-card-kicker {
          color: var(--login-primary);
          font-size: 0.76rem;
          letter-spacing: 0.08em;
          font-weight: 850;
        }

        .login-header h2 {
          color: var(--login-strong);
          font-size: 2rem;
          line-height: 1.12;
          font-weight: 900;
        }

        .login-header p {
          color: var(--login-muted);
          font-size: 0.94rem;
          line-height: 1.6;
        }

        .login-toggle {
          margin-bottom: 24px;
          padding: 5px;
          border-radius: 16px;
          background: rgba(241, 245, 249, 0.86);
          border: 1px solid rgba(226, 232, 240, 0.92);
        }

        .login-toggle button {
          min-height: 42px;
          border-radius: 12px;
          color: var(--login-muted);
          font-weight: 800;
        }

        .login-toggle button.active {
          color: var(--login-primary);
          background: #ffffff;
          box-shadow: 0 10px 24px rgba(15, 23, 42, 0.1);
        }

        .login-form-group {
          margin-bottom: 20px;
        }

        .login-form-label {
          margin-bottom: 9px;
          color: var(--login-strong);
          font-size: 0.84rem;
          font-weight: 750;
          letter-spacing: 0;
        }

        .login-form-control {
          min-height: 50px;
          padding: 14px 46px;
          border-radius: 14px;
          color: var(--login-strong);
          background: rgba(255, 255, 255, 0.82);
          border: 1px solid var(--login-line);
          box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
        }

        .login-form-control:focus {
          background: #ffffff;
          border-color: var(--login-primary);
          box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.14), 0 8px 22px rgba(15, 23, 42, 0.08);
        }

        .login-form-control:focus + .login-input-icon,
        .login-form-control:not(:placeholder-shown) + .login-input-icon {
          color: var(--login-primary);
        }

        .password-toggle:hover {
          background: rgba(99, 102, 241, 0.1);
          color: var(--login-primary);
        }

        .login-error {
          min-height: 44px;
          background: #fef2f2;
          border: 1px solid #fecaca;
          color: #b91c1c;
          border-radius: 14px;
        }

        .login-btn,
        .contact-admin-btn {
          min-height: 50px;
          border-radius: 14px;
          font-weight: 800;
        }

        .login-btn {
          margin-top: 4px;
          background: linear-gradient(135deg, var(--login-primary), var(--login-primary-hover));
          box-shadow: 0 16px 30px rgba(79, 70, 229, 0.28), inset 0 1px 0 rgba(255,255,255,0.22);
        }

        .login-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 22px 40px rgba(79, 70, 229, 0.34), inset 0 1px 0 rgba(255,255,255,0.22);
        }

        .contact-admin-btn {
          margin-top: 16px;
          color: #047857;
          background: rgba(255, 255, 255, 0.76);
          border: 1px solid rgba(16, 185, 129, 0.28);
          box-shadow: 0 10px 22px rgba(16, 185, 129, 0.09);
        }

        .contact-admin-btn:hover {
          background: rgba(236, 253, 245, 0.94);
          box-shadow: 0 16px 28px rgba(16, 185, 129, 0.14);
        }

        .login-footer {
          margin-top: 24px;
          padding-top: 22px;
          border-top: 1px solid rgba(226, 232, 240, 0.86);
          color: var(--login-muted);
        }

        .login-footer a {
          color: var(--login-primary) !important;
          text-decoration: none;
          font-weight: 800;
          position: relative;
          transition: color 0.2s ease;
        }

        .login-footer a:hover {
          color: var(--login-primary-hover) !important;
        }

        .login-register-link::after {
          content: '';
          position: absolute;
          left: 0;
          right: 0;
          bottom: -3px;
          height: 2px;
          border-radius: 999px;
          background: linear-gradient(135deg, var(--login-primary), var(--login-primary-hover));
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.2s ease;
        }

        .login-register-link:hover::after {
          transform: scaleX(1);
        }

        @media (max-width: 1040px) {
          .login-container {
            grid-template-columns: 1fr;
          }

          .login-visual {
            min-height: 42vh;
          }

          .login-visual img {
            min-height: 42vh;
          }

          .login-brandbar {
            left: 24px;
            right: 24px;
          }

          .login-visual-content {
            inset: auto 28px 28px 28px;
          }

          .login-form-panel {
            min-height: auto;
            padding: 34px 20px 46px;
          }
        }

        @media (max-width: 640px) {
          .login-brandbar {
            top: 18px;
            left: 18px;
            right: 18px;
          }

          .login-status-pill,
          .login-brand-subtitle,
          .login-metrics {
            display: none;
          }

          .login-visual {
            min-height: 34vh;
          }

          .login-visual img {
            min-height: 34vh;
          }

          .login-visual-content h1 {
            font-size: clamp(2.15rem, 12vw, 3.1rem);
          }

          .login-visual-content p {
            font-size: 0.9rem;
            line-height: 1.55;
          }

          .login-card {
            padding: 28px 20px;
            border-radius: 22px;
          }

          .login-logo {
            width: 64px;
            height: 64px;
          }

          .login-logo img {
            height: 60px;
          }

          .login-header h2 {
            font-size: 1.6rem;
          }

          .login-form-control {
            min-height: 48px;
          }
        }
      `}</style>

      <section className="login-visual" aria-label="PT. Bintang Plastik Sempurna">
        <div className="login-brandbar">
          <div className="login-brandmark">
            <div className="login-brand-icon">
              <img src={bpsLogo} alt="" aria-hidden="true" />
            </div>
            <div>
              <span className="login-brand-title">Bintang Plastik Sempurna</span>
              <span className="login-brand-subtitle">Production & Distribution System</span>
            </div>
          </div>
          <div style={{ position: 'relative' }}>
            <button
              type="button"
              className="login-status-pill"
              onClick={() => setShowSecurityInfo(prev => !prev)}
              aria-expanded={showSecurityInfo}
              aria-controls="login-security-info"
            >
              <ShieldCheck size={16} /> Secure Access
            </button>

            {showSecurityInfo && (
              <div id="login-security-info" className="login-security-popover" role="status">
                <h3>Akses Sistem Terproteksi</h3>
                <p>Login BPS menggunakan token sesi setelah autentikasi berhasil. Data dashboard hanya dapat dibuka oleh akun yang sudah masuk.</p>
                <div className="login-security-list">
                  <div className="login-security-item"><span className="login-security-dot" /> Route dashboard dilindungi</div>
                  <div className="login-security-item"><span className="login-security-dot" /> Sesi tersimpan setelah login valid</div>
                  <div className="login-security-item"><span className="login-security-dot" /> Akses role dipakai di modul utama</div>
                </div>
              </div>
            )}
          </div>
        </div>
        <img src={bpsPhoto} alt="Area operasional PT. Bintang Plastik Sempurna" />
        <div className="login-visual-content">
          <span className="login-kicker">PT. Bintang Plastik Sempurna</span>
          <h1>BPS System</h1>
          <p>Satu akses terpadu untuk mengelola operasional produksi, distribusi, dan administrasi perusahaan.</p>
          <div className="login-metrics" aria-label="Ringkasan sistem BPS">
            <div className="login-metric">
              <strong>Admin</strong>
              <span>Kontrol data internal</span>
            </div>
            <div className="login-metric">
              <strong>Supplier</strong>
              <span>Pengajuan bahan baku</span>
            </div>
            <div className="login-metric">
              <strong>Customer</strong>
              <span>Portal data pelanggan</span>
            </div>
          </div>
        </div>
      </section>

      <main className="login-form-panel" style={{ '--login-bg-image': `url(${bpsPhoto})` }}>
      <div className="login-card">
        <div className="login-header">
          <div className="login-logo-row">
            <div className="login-logo">
              <img src={bpsLogo} alt="BPS Logo" />
            </div>
            <div>
              <p className="login-card-kicker">Enterprise Login</p>
              <h2>Selamat Datang</h2>
            </div>
          </div>
          <p>Masuk ke akun BPS System</p>
        </div>

        {error && <div className="login-error">{error}</div>}
        {accountStatus && (
          <div className="login-error" style={{ textAlign: 'left', background: accountStatus === 'pending' ? '#fffbeb' : '#fef2f2', borderColor: accountStatus === 'pending' ? '#fde68a' : '#fecaca', color: accountStatus === 'pending' ? '#92400e' : '#991b1b' }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div style={{ marginTop: 2 }}>{accountStatus === 'pending' ? <Clock3 size={22} /> : <Ban size={22} />}</div>
              <div>
                <strong>{accountStatus === 'pending' ? 'Akun Menunggu Persetujuan' : 'Akun Diblokir'}</strong>
                <p style={{ margin: '6px 0 8px', lineHeight: 1.5 }}>{accountStatus === 'pending' ? 'Terima kasih telah mendaftar. Akun Anda sedang diperiksa Administrator.' : 'Akun Anda telah dinonaktifkan Administrator. Hubungi Admin apabila terjadi kesalahan.'}</p>
                {accountStatus === 'pending' && <span className="badge" style={{ background: '#fef3c7', color: '#92400e' }}>Pending Approval</span>}
              </div>
            </div>
          </div>
        )}

        <div className="login-toggle">
          <button 
            type="button" 
            className={useEmail ? 'active' : ''} 
            onClick={() => { setUseEmail(true); setIdentifier(''); setError(''); }}
          >
            Email
          </button>
          <button 
            type="button" 
            className={!useEmail ? 'active' : ''} 
            onClick={() => { setUseEmail(false); setIdentifier(''); setError(''); }}
          >
            No. Telepon
          </button>
        </div>

        <form onSubmit={handleLogin}>
          <div className="login-form-group">
            <label className="login-form-label">{useEmail ? 'Email' : 'Nomor Telepon'}</label>
            <div className="login-input-wrapper">
              <input 
                type={useEmail ? 'email' : 'text'} 
                className="login-form-control" 
                placeholder={useEmail ? 'admin@example.com' : '081234567890'} 
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
              />
              <div className="login-input-icon">
                {useEmail ? <Mail size={18} /> : <Phone size={18} />}
              </div>
            </div>
          </div>

          <div className="login-form-group">
            <label className="login-form-label">Password</label>
            <div className="login-input-wrapper">
              <input 
                type={showPassword ? 'text' : 'password'} 
                className="login-form-control" 
                placeholder="********" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <div className="login-input-icon">
                <Lock size={18} />
              </div>
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(prev => !prev)}
                aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? <><Loader2 size={18} className="spin-icon"/> Memproses...</> : <>Masuk Sekarang <ArrowRight size={18} /></>}
          </button>
        </form>

        <a href={adminWhatsappUrl} target="_blank" rel="noopener noreferrer" className="contact-admin-btn">
          <MessageCircle size={18} />
          Hubungi Admin via WhatsApp
        </a>

        <div className="login-footer">
          <p style={{ marginBottom: '10px' }}>
            Belum punya akun? <Link to="/register" className="login-register-link">Daftar di sini</Link>
          </p>
          <p style={{ margin: 0 }}>&copy; {new Date().getFullYear()} PT. Bintang Plastik Sempurna</p>
        </div>
      </div>
      </main>
    </div>
  );
}

export default Login;
