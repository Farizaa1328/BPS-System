import React, { useState } from 'react';
import { User, Lock, Palette, Bell, Save, Shield, Volume2, VolumeX } from 'lucide-react';
import api from './api';

const Settings = ({ theme, toggleTheme }) => {
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  
  // Profile State
  const userEmail = localStorage.getItem('userEmail') || '';
  const role = localStorage.getItem('role') || 'admin';
  const [profileData, setProfileData] = useState({
    email: userEmail,
    name: userEmail.split('@')[0],
    phone: '',
    profilePhotoFile: null
  });

  // Password State
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // Notification State
  const [notifSettings, setNotifSettings] = useState({
    volume: parseInt(localStorage.getItem('notifVolume') || '100'),
    muted: localStorage.getItem('notifMuted') === 'true',
    soundType: localStorage.getItem('notifSoundType') || 'default'
  });

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      const formData = new FormData();
      formData.append('name', profileData.name);
      formData.append('phone', profileData.phone);
      if (profileData.profilePhotoFile) {
        formData.append('profilePhoto', profileData.profilePhotoFile);
      }

      const res = await api.put('/auth/profile', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      if (res.data && res.data.user) {
         localStorage.setItem('profilePhoto', res.data.user.profilePhoto || '');
      }

      setMessage('Profil berhasil diperbarui!');
      setLoading(false);
      setTimeout(() => window.location.reload(), 1500); // Reload to apply avatar changes on topbar
    } catch (error) {
      console.error(error);
      setMessage('Gagal memperbarui profil: ' + (error.response?.data?.message || error.message));
      setLoading(false);
    }
  };

  const handlePasswordSave = async (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setMessage('Password baru dan konfirmasi tidak cocok!');
      return;
    }
    setLoading(true);
    setMessage('');
    try {
      // Dummy API call - replace with actual endpoint when ready
      // await api.post('/auth/change-password', passwordData);
      setTimeout(() => {
        setMessage('Password berhasil diubah!');
        setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        setLoading(false);
      }, 1000);
    } catch (error) {
      setMessage('Gagal mengubah password.');
      setLoading(false);
    }
  };

  const handleNotifSave = (e) => {
    e.preventDefault();
    localStorage.setItem('notifVolume', notifSettings.volume.toString());
    localStorage.setItem('notifMuted', notifSettings.muted.toString());
    localStorage.setItem('notifSoundType', notifSettings.soundType);
    setMessage('Pengaturan notifikasi berhasil disimpan!');
    setTimeout(() => setMessage(''), 3000);
  };

  const testSound = () => {
    if (notifSettings.muted) return;
    const soundUrls = {
      'default': 'https://assets.mixkit.co/active_storage/sfx/2357/2357-preview.mp3',
      'alert': 'https://assets.mixkit.co/active_storage/sfx/2358/2358-preview.mp3',
      'chime': 'https://assets.mixkit.co/active_storage/sfx/2354/2354-preview.mp3'
    };
    
    const sound = new Audio(soundUrls[notifSettings.soundType] || soundUrls['default']);
    sound.volume = notifSettings.volume / 100;
    sound.play().catch(err => {
      console.log("Play failed:", err);
      alert("Klik di mana saja pada halaman terlebih dahulu untuk mengaktifkan suara.");
    });
  };

  return (
    <div className="settings-container card">
      <style>{`
        .settings-container {
          display: flex;
          min-height: 600px;
          border-radius: 24px;
          overflow: hidden;
          background: var(--bg-card);
        }
        .settings-sidebar {
          width: 250px;
          background: var(--bg-secondary);
          border-right: 1px solid var(--border-card);
          padding: 24px 0;
        }
        .settings-sidebar-title {
          padding: 0 24px 16px;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .settings-tab {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 24px;
          color: var(--text-main);
          cursor: pointer;
          transition: all 0.2s ease;
          font-weight: 600;
          font-size: 0.95rem;
          border-left: 3px solid transparent;
        }
        .settings-tab:hover {
          background: var(--bg-secondary-hover);
        }
        .settings-tab.active {
          background: var(--bg-card);
          color: var(--primary);
          border-left-color: var(--primary);
        }
        .settings-content {
          flex: 1;
          padding: 40px;
          overflow-y: auto;
        }
        .settings-header {
          margin-bottom: 32px;
        }
        .settings-header h3 {
          margin: 0 0 8px 0;
          font-size: 1.5rem;
          color: var(--text-strong);
        }
        .settings-header p {
          margin: 0;
          color: var(--text-muted);
          font-size: 0.95rem;
        }
        .settings-form {
          max-width: 500px;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .settings-alert {
          padding: 12px 16px;
          border-radius: 8px;
          background: rgba(34, 197, 94, 0.1);
          color: #16a34a;
          border: 1px solid rgba(34, 197, 94, 0.2);
          font-weight: 500;
          font-size: 0.9rem;
        }
        .settings-alert.error {
          background: rgba(239, 68, 68, 0.1);
          color: #dc2626;
          border-color: rgba(239, 68, 68, 0.2);
        }
      `}</style>

      <div className="settings-sidebar">
        <div className="settings-sidebar-title">Pengaturan Sistem</div>
        <div className={`settings-tab ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>
          <User size={18} /> Profil
        </div>
        <div className={`settings-tab ${activeTab === 'security' ? 'active' : ''}`} onClick={() => setActiveTab('security')}>
          <Shield size={18} /> Keamanan
        </div>
        <div className={`settings-tab ${activeTab === 'appearance' ? 'active' : ''}`} onClick={() => setActiveTab('appearance')}>
          <Palette size={18} /> Tampilan
        </div>
        <div className={`settings-tab ${activeTab === 'notifications' ? 'active' : ''}`} onClick={() => setActiveTab('notifications')}>
          <Bell size={18} /> Notifikasi
        </div>
      </div>

      <div className="settings-content">
        {message && (
          <div className={`settings-alert ${message.includes('Gagal') || message.includes('tidak cocok') ? 'error' : ''}`} style={{ marginBottom: '24px' }}>
            {message}
          </div>
        )}

        {activeTab === 'profile' && (
          <div>
            <div className="settings-header">
              <h3>Profil Pengguna</h3>
              <p>Kelola informasi publik dan data pribadi Anda.</p>
            </div>
            <form className="settings-form" onSubmit={handleProfileSave}>
              <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '16px' }}>
                <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--bg-secondary)', border: '2px solid var(--border-card)', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {profileData.profilePhotoFile ? (
                     <img src={URL.createObjectURL(profileData.profilePhotoFile)} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : profileData.profilePhotoUrl ? (
                     <img src={api.defaults.baseURL ? api.defaults.baseURL.replace('/api', '') + profileData.profilePhotoUrl : `http://localhost:5000${profileData.profilePhotoUrl}`} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                     <User size={40} color="var(--text-muted)" />
                  )}
                </div>
                <div style={{ flex: 1 }}>
                  <label className="form-label" style={{ marginBottom: '8px' }}>Foto Profil</label>
                  <input 
                    type="file" 
                    accept="image/*"
                    className="form-control" 
                    onChange={(e) => setProfileData({...profileData, profilePhotoFile: e.target.files[0]})} 
                    style={{ padding: '8px 12px' }}
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Alamat Email</label>
                <input 
                  type="email" 
                  className="form-control" 
                  value={profileData.email} 
                  onChange={(e) => setProfileData({...profileData, email: e.target.value})} 
                  disabled 
                  title="Email tidak dapat diubah"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Nama Lengkap</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={profileData.name} 
                  onChange={(e) => setProfileData({...profileData, name: e.target.value})} 
                />
              </div>
              <div className="form-group">
                <label className="form-label">Nomor Telepon</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="0812xxxxxx"
                  value={profileData.phone} 
                  onChange={(e) => setProfileData({...profileData, phone: e.target.value})} 
                />
              </div>
              <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }} disabled={loading}>
                <Save size={18} /> Simpan Profil
              </button>
            </form>
          </div>
        )}

        {activeTab === 'security' && (
          <div>
            <div className="settings-header">
              <h3>Keamanan Akun</h3>
              <p>Ubah password untuk menjaga keamanan akun Anda.</p>
            </div>
            <form className="settings-form" onSubmit={handlePasswordSave}>
              <div className="form-group">
                <label className="form-label">Password Saat Ini</label>
                <input 
                  type="password" 
                  className="form-control" 
                  value={passwordData.currentPassword} 
                  onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})} 
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Password Baru</label>
                <input 
                  type="password" 
                  className="form-control" 
                  value={passwordData.newPassword} 
                  onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})} 
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Konfirmasi Password Baru</label>
                <input 
                  type="password" 
                  className="form-control" 
                  value={passwordData.confirmPassword} 
                  onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})} 
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }} disabled={loading}>
                <Lock size={18} /> Ubah Password
              </button>
            </form>
          </div>
        )}

        {activeTab === 'appearance' && (
          <div>
            <div className="settings-header">
              <h3>Tampilan</h3>
              <p>Sesuaikan tampilan aplikasi sesuai preferensi Anda.</p>
            </div>
            <div className="settings-form">
              <div className="form-group">
                <label className="form-label">Tema Aplikasi</label>
                <div style={{ display: 'flex', gap: '16px', marginTop: '8px' }}>
                  <div 
                    onClick={() => theme !== 'light' && toggleTheme()}
                    style={{ 
                      padding: '16px', border: `2px solid ${theme === 'light' ? 'var(--primary)' : 'var(--border-card)'}`, 
                      borderRadius: '12px', cursor: 'pointer', flex: 1, textAlign: 'center',
                      background: theme === 'light' ? 'rgba(99, 102, 241, 0.05)' : 'transparent'
                    }}
                  >
                    <div style={{ fontSize: '1rem', fontWeight: 600, color: theme === 'light' ? 'var(--primary)' : 'var(--text-main)' }}>Light Mode</div>
                  </div>
                  <div 
                    onClick={() => theme !== 'dark' && toggleTheme()}
                    style={{ 
                      padding: '16px', border: `2px solid ${theme === 'dark' ? 'var(--primary)' : 'var(--border-card)'}`, 
                      borderRadius: '12px', cursor: 'pointer', flex: 1, textAlign: 'center',
                      background: theme === 'dark' ? 'rgba(99, 102, 241, 0.05)' : 'transparent'
                    }}
                  >
                    <div style={{ fontSize: '1rem', fontWeight: 600, color: theme === 'dark' ? 'var(--primary)' : 'var(--text-main)' }}>Dark Mode</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div>
            <div className="settings-header">
              <h3>Notifikasi</h3>
              <p>Atur preferensi pemberitahuan sistem Anda.</p>
            </div>
            <form className="settings-form" onSubmit={handleNotifSave}>
              <div className="form-group">
                <label className="form-label">Jenis Suara Notifikasi</label>
                <select 
                  className="form-control"
                  value={notifSettings.soundType}
                  onChange={(e) => setNotifSettings({...notifSettings, soundType: e.target.value})}
                  disabled={notifSettings.muted}
                >
                  <option value="default">Default (Mixkit 1)</option>
                  <option value="alert">Alert (Mixkit 2)</option>
                  <option value="chime">Chime (Mixkit 3)</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Volume Suara Notifikasi</span>
                  <span>{notifSettings.volume}%</span>
                </label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <VolumeX size={18} color="var(--text-muted)" />
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={notifSettings.volume}
                    onChange={(e) => setNotifSettings({...notifSettings, volume: parseInt(e.target.value)})}
                    style={{ flex: 1, accentColor: 'var(--primary)', cursor: 'pointer' }}
                    disabled={notifSettings.muted}
                  />
                  <Volume2 size={18} color="var(--primary)" />
                </div>
              </div>

              <div className="form-group" style={{ flexDirection: 'row', alignItems: 'center', gap: '12px', cursor: 'pointer' }} onClick={() => setNotifSettings({...notifSettings, muted: !notifSettings.muted})}>
                <input 
                  type="checkbox" 
                  checked={notifSettings.muted}
                  onChange={() => {}} // Handled by div onClick for better UX
                  style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                />
                <label className="form-label" style={{ margin: 0, cursor: 'pointer' }}>Matikan semua suara notifikasi (Mute)</label>
              </div>

              <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                <button type="submit" className="btn btn-primary">
                  <Save size={18} /> Simpan Pengaturan
                </button>
                <button type="button" className="btn btn-secondary" onClick={testSound} disabled={notifSettings.muted}>
                  Coba Suara
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Settings;