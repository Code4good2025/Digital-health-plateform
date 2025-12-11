import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/useAuth'
import { useLanguage } from '../context/useLanguage'
import DashboardLayout from '../components/DashboardLayout'
import '../styles/Dashboard.css'

export default function SettingsPage() {
  const { user, token, logout } = useAuth()
  const language = useLanguage()
  const setLang = language?.setLang

  const [profile, setProfile] = useState({
    name: user?.name || '',
    dob: user?.dob || '',
    gender: user?.gender || '',
    phone: user?.phone || '',
    email: user?.email || ''
  })

  const [settings, setSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    appNotifications: true,
    language: language?.lang || 'en'
  })

  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' })
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)

  useEffect(() => {
    // seed with user data when available
    setProfile(p => ({ ...p, name: user?.name || '', phone: user?.phone || '', email: user?.email || '' }))
  }, [user])

  const updateProfileField = (key, value) => setProfile(prev => ({ ...prev, [key]: value }))
  const toggleSetting = (key) => setSettings(prev => ({ ...prev, [key]: !prev[key] }))
  const changeSetting = (key, value) => setSettings(prev => ({ ...prev, [key]: value }))

  const handleSaveProfile = async () => {
    if (!user?.id) return setMessage('Not signed in')
    if (!profile.name || profile.name.trim().length < 2) return setMessage('Please enter your name')
    if (profile.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) return setMessage('Please enter a valid email')
    setBusy(true)
    try {
      const res = await fetch(`/api/patients/${encodeURIComponent(user.id)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(profile)
      })
      if (res.ok) {
        setMessage('Profile updated')
        setTimeout(() => setMessage(''), 3000)
      } else {
        const txt = await res.text()
        setMessage(`Error updating profile: ${txt}`)
      }
    } catch (e) {
      console.error(e)
      setMessage('Error updating profile')
    } finally { setBusy(false) }
  }

  const handleSaveSettings = async () => {
    if (!user?.id) return setMessage('Not signed in')
    setBusy(true)
    try {
      // store settings on patient record for now
      const res = await fetch(`/api/patients/${encodeURIComponent(user.id)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ preferences: settings })
      })
      if (res.ok) {
        if (setLang) setLang(settings.language)
        setMessage('Settings saved')
        setTimeout(() => setMessage(''), 3000)
      } else {
        setMessage('Error saving settings')
      }
    } catch (e) {
      console.error(e)
      setMessage('Error saving settings')
    } finally { setBusy(false) }
  }

  const handleChangePassword = async () => {
    if (!passwords.newPassword || passwords.newPassword !== passwords.confirmPassword) return setMessage('New passwords do not match')
    if (passwords.newPassword.length < 6) return setMessage('New password must be at least 6 characters')
    setBusy(true)
    try {
      const res = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ currentPassword: passwords.currentPassword, newPassword: passwords.newPassword })
      })
      const json = await res.json()
      if (res.ok && json.ok) {
        setMessage('Password updated')
        setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' })
      } else {
        setMessage(json.error || 'Failed to change password')
      }
    } catch (e) {
      console.error(e)
      setMessage('Error changing password')
    } finally { setBusy(false) }
  }

  const handleLogout = () => {
    logout()
    window.location.href = '/'
  }

  const handleDeleteAccount = () => {
    setShowDeleteModal(true)
  }

  const confirmDeleteAccount = async () => {
    setShowDeleteModal(false)
    if (!user?.id) return setMessage('Not signed in')
    setBusy(true)
    try {
      const res = await fetch(`/api/patients/${encodeURIComponent(user.id)}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } })
      if (res.ok) {
        setMessage('Account deleted')
        setTimeout(() => { logout(); window.location.href = '/' }, 1200)
      } else {
        const txt = await res.text()
        setMessage(`Error deleting account: ${txt}`)
      }
    } catch (e) {
      console.error(e)
      setMessage('Error deleting account')
    } finally { setBusy(false) }
  }

  return (
    <DashboardLayout activeTab="settings" userRole={user?.role || 'patient'}>
      <div className="dashboard-content">
        <h1>Settings</h1>
        {message && <div className="message">{message}</div>}

        <div className="settings-grid">
          <div className="card-item">
            <h2>Profile</h2>
            <label>Name
              <input value={profile.name} onChange={e => updateProfileField('name', e.target.value)} />
            </label>
            <label>Date of Birth
              <input type="date" value={profile.dob} onChange={e => updateProfileField('dob', e.target.value)} />
            </label>
            <label>Gender
              <select value={profile.gender} onChange={e => updateProfileField('gender', e.target.value)}>
                <option value="">Prefer not to say</option>
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Other</option>
              </select>
            </label>
            <label>Phone
              <input value={profile.phone} onChange={e => updateProfileField('phone', e.target.value)} />
            </label>
            <label>Email
              <input value={profile.email} onChange={e => updateProfileField('email', e.target.value)} />
            </label>
            <div style={{display:'flex', gap:8, marginTop:8}}>
              <button className="btn btn-primary" onClick={handleSaveProfile} disabled={busy}>Save Profile</button>
            </div>
          </div>

          <div className="card-item">
            <h2>Notifications</h2>
            <label className="checkbox-label"><input type="checkbox" checked={settings.emailNotifications} onChange={() => toggleSetting('emailNotifications')} /> Email</label>
            <label className="checkbox-label"><input type="checkbox" checked={settings.smsNotifications} onChange={() => toggleSetting('smsNotifications')} /> SMS</label>
            <label className="checkbox-label"><input type="checkbox" checked={settings.appNotifications} onChange={() => toggleSetting('appNotifications')} /> App</label>
            <div style={{marginTop:8}}>
              <label>Language
                <select value={settings.language} onChange={e => changeSetting('language', e.target.value)}>
                  <option value="en">English</option>
                  <option value="kr">Krio</option>
                </select>
              </label>
            </div>
            <div style={{display:'flex', gap:8, marginTop:8}}>
              <button className="btn btn-primary" onClick={handleSaveSettings} disabled={busy}>Save Preferences</button>
            </div>
          </div>

          <div className="card-item">
            <h2>Security</h2>
            <label>Current PIN / Password
              <input type="password" value={passwords.currentPassword} onChange={e => setPasswords(p => ({ ...p, currentPassword: e.target.value }))} />
            </label>
            <label>New PIN / Password
              <input type="password" value={passwords.newPassword} onChange={e => setPasswords(p => ({ ...p, newPassword: e.target.value }))} />
            </label>
            <label>Confirm New
              <input type="password" value={passwords.confirmPassword} onChange={e => setPasswords(p => ({ ...p, confirmPassword: e.target.value }))} />
            </label>
            <div style={{display:'flex', gap:8, marginTop:8}}>
              <button className="btn btn-primary" onClick={handleChangePassword} disabled={busy}>Change Password</button>
            </div>
          </div>

          <div className="card-item">
            <h2>Account</h2>
            <div style={{display:'flex', flexDirection:'column', gap:8}}>
              <button className="btn btn-outline" onClick={handleLogout}>Logout</button>
              <button className="btn btn-danger" onClick={handleDeleteAccount} disabled={busy}>Delete Account</button>
            </div>
          </div>
        </div>
        {showDeleteModal && (
          <div className="modal-overlay">
            <div className="modal-card">
              <h3>Confirm account deletion</h3>
              <p>This action is irreversible. Do you want to permanently delete your account?</p>
              <div style={{display:'flex', gap:8, marginTop:12, justifyContent:'flex-end'}}>
                <button className="btn btn-outline" onClick={() => setShowDeleteModal(false)}>Cancel</button>
                <button className="btn btn-danger" onClick={confirmDeleteAccount} disabled={busy}>Delete</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
