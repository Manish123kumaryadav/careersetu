import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import Logo from '../components/common/Logo';
import api from '../services/apiClient';

export default function PasswordPage({ reset = false }) {
  const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [loading, setLoading] = useState(false); const [params] = useSearchParams(); const navigate = useNavigate();
  const submit = async (e) => { e.preventDefault(); setLoading(true); try { if (reset) { await api.post('/auth/reset-password', { token: params.get('token'), password }); toast.success('Password reset successful'); navigate('/login'); } else { await api.post('/auth/forgot-password', { email }); toast.success('If the account exists, reset instructions were sent.'); } } catch (err) { toast.error(err.response?.data?.message || 'Request could not be completed'); } finally { setLoading(false); } };
  return <div className="flex min-h-screen items-center justify-center bg-[#f5f8fe] p-4"><main className="w-full max-w-md rounded-2xl bg-white p-8 shadow-card"><Logo/><h1 className="mt-8 text-2xl font-extrabold">{reset ? 'Create a new password' : 'Forgot your password?'}</h1><p className="mt-2 text-sm text-slate-500">{reset ? 'Choose a strong password for your CareerSetu account.' : 'Enter your email and we’ll send a secure reset link.'}</p><form onSubmit={submit} className="mt-6 space-y-4">{reset ? <label className="label">New password<input required minLength="8" type="password" className="input mt-1" value={password} onChange={(e) => setPassword(e.target.value)}/></label> : <label className="label">Email address<input required type="email" className="input mt-1" value={email} onChange={(e) => setEmail(e.target.value)}/></label>}<button disabled={loading} className="btn-primary w-full">{loading ? 'Please wait…' : reset ? 'Reset password' : 'Send reset link'}</button></form><Link to="/login" className="mt-5 block text-center text-sm font-semibold text-primary-600">Back to login</Link></main></div>;
}
