import React, { useState, useEffect } from 'react';
import api from './api';
import { Loader2, Plus, Edit, Trash2, Shield, User, X } from 'lucide-react';

function UsersManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [roleForm, setRoleForm] = useState('user');

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await api.get('/users');
      setUsers(response.data);
    } catch (error) {
      console.error("Gagal memuat pengguna:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleEditRole = (user) => {
    setEditUser(user);
    setRoleForm(user.role);
    setShowModal(true);
  };

  const handleSaveRole = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/users/${editUser.id}/role`, { role: roleForm });
      setShowModal(false);
      setEditUser(null);
      fetchUsers();
    } catch (error) {
      alert("Gagal memperbarui role pengguna.");
    }
  };

  const handleDeleteUser = async (id) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus pengguna ini secara permanen?")) {
      try {
        await api.delete(`/users/${id}`);
        fetchUsers();
      } catch (error) {
        alert(error.response?.data?.message || "Gagal menghapus pengguna.");
      }
    }
  };

  if (loading && users.length === 0) {
    return (
      <div className="card">
        <div className="loading-container">
          <Loader2 size={32} className="loading-spin" />
          Memuat Pengguna...
        </div>
      </div>
    );
  }

  return (
    <div className="card" style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Shield size={24} style={{ color: 'var(--primary)' }} /> 
          Manajemen Pengguna
        </h3>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>EMAIL</th>
              <th>NO TELEPON</th>
              <th>ROLE</th>
              <th>BERGABUNG SEJAK</th>
              <th style={{ textAlign: 'right' }}>AKSI</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.email || '-'}</td>
                <td>{user.phone || '-'}</td>
                <td>
                  <span className="badge" style={{ 
                    backgroundColor: user.role === 'admin' ? 'rgba(239, 68, 68, 0.1)' : 
                                     user.role === 'customer' ? 'rgba(16, 185, 129, 0.1)' :
                                     user.role === 'supplier' ? 'rgba(245, 158, 11, 0.1)' :
                                     'rgba(59, 130, 246, 0.1)', 
                    color: user.role === 'admin' ? '#ef4444' : 
                           user.role === 'customer' ? '#10b981' :
                           user.role === 'supplier' ? '#f59e0b' :
                           '#3b82f6' 
                  }}>
                    {user.role.toUpperCase()}
                  </span>
                </td>
                <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                <td style={{ textAlign: 'right' }}>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                    <button onClick={() => handleEditRole(user)} className="btn btn-icon btn-edit" title="Ubah Role">
                      <Edit size={16} />
                    </button>
                    <button onClick={() => handleDeleteUser(user.id)} className="btn btn-icon btn-delete" title="Hapus Pengguna">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: '24px' }}>Tidak ada pengguna ditemukan.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '420px', padding: 0, overflow: 'hidden' }}>
            <div className="modal-header" style={{ padding: '20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '40px', height: '40px', background: 'var(--bg-secondary)', borderRadius: '10px', color: 'var(--primary)', flexShrink: 0 }}>
                <Shield size={20} />
              </div>
              <h3 style={{ margin: 0, fontSize: '1.25rem', flex: 1 }}>Ubah Role Pengguna</h3>
              <button type="button" className="modal-close" onClick={() => setShowModal(false)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', padding: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}><X size={20}/></button>
            </div>
            <form onSubmit={handleSaveRole}>
              <div className="modal-body" style={{ padding: '24px 20px' }}>
                <div className="form-group" style={{ marginBottom: '20px' }}>
                  <label className="form-label" style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Identitas Pengguna</label>
                  <input type="text" className="form-control" value={editUser?.email || editUser?.phone || ''} readOnly style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg-secondary)', color: 'var(--text-secondary)', cursor: 'not-allowed', boxSizing: 'border-box' }} />
                </div>
                <div className="form-group">
                  <label className="form-label" style={{ display: 'block', marginBottom: '8px', fontWeight: '500', fontSize: '0.875rem' }}>Hak Akses (Role)</label>
                  <select className="form-control" value={roleForm} onChange={(e) => setRoleForm(e.target.value)} style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)', boxSizing: 'border-box', cursor: 'pointer' }}>
                    <option value="user">User (Staf Biasa)</option>
                    <option value="admin">Admin (Akses Penuh)</option>
                    <option value="customer">Customer (Pelanggan)</option>
                    <option value="supplier">Supplier (Pemasok)</option>
                  </select>
                </div>
              </div>
              <div className="modal-footer" style={{ padding: '16px 20px', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'flex-end', gap: '12px', background: 'var(--bg-secondary)' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Batal</button>
                <button type="submit" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>Simpan Perubahan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default UsersManagement;
