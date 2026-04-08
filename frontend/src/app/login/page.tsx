"use client";

import React, { useState, useContext } from 'react';
import { AuthContext } from '@/context/AuthContext';
import api from '@/lib/axios';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Utensils, Mail, Lock, AlertCircle } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);
  const { login }   = useContext(AuthContext);
  const router      = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/auth/login', { email, password });
      login(res.data.token, { _id: res.data._id, email: res.data.email });
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'var(--bg)', padding:'24px', position:'relative', overflow:'hidden' }}>

      {/* Background glows */}
      <div style={{ position:'absolute', top:'-20%', left:'-10%', width:500, height:500, borderRadius:'50%', background:'radial-gradient(circle, rgba(34,197,94,0.07) 0%, transparent 70%)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', bottom:'-20%', right:'-10%', width:500, height:500, borderRadius:'50%', background:'radial-gradient(circle, rgba(45,212,191,0.05) 0%, transparent 70%)', pointerEvents:'none' }} />

      <div style={{ width:'100%', maxWidth:440, position:'relative', zIndex:1 }}>

        {/* Logo */}
        <div style={{ textAlign:'center', marginBottom:40 }}>
          <Link href="/" style={{ display:'inline-flex', alignItems:'center', gap:10, textDecoration:'none' }}>
            <div style={{ width:44, height:44, background:'linear-gradient(135deg,#22c55e,#16a34a)', borderRadius:12, display:'flex', alignItems:'center', justifyContent:'center' }}>
              <Utensils size={22} color="white" />
            </div>
            <span style={{ fontFamily:"'Syne',sans-serif", fontSize:24, fontWeight:800, color:'var(--text-primary)' }}>
              Nutri<span style={{ color:'var(--green-bright)' }}>AI</span>
            </span>
          </Link>
        </div>

        {/* Card */}
        <div className="glass" style={{ borderRadius:24, padding:'40px 36px' }}>
          <h1 style={{ fontFamily:"'Syne',sans-serif", fontSize:28, fontWeight:800, color:'var(--text-primary)', marginBottom:8 }}>Welcome back</h1>
          <p style={{ fontSize:15, color:'var(--text-muted)', marginBottom:32 }}>Sign in to your NutriAI account</p>

          {error && (
            <div style={{ display:'flex', alignItems:'center', gap:10, background:'rgba(248,113,113,0.08)', border:'1px solid rgba(248,113,113,0.2)', borderRadius:12, padding:'12px 16px', marginBottom:24 }}>
              <AlertCircle size={16} color="#f87171" style={{ flexShrink:0 }} />
              <span style={{ fontSize:14, color:'#f87171' }}>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:20 }}>
            {/* Email */}
            <div>
              <label style={{ display:'block', fontSize:13, fontWeight:600, color:'var(--text-secondary)', marginBottom:8, letterSpacing:'0.04em' }}>EMAIL</label>
              <div style={{ position:'relative' }}>
                <Mail size={16} color="var(--text-muted)" style={{ position:'absolute', left:16, top:'50%', transform:'translateY(-50%)', pointerEvents:'none' }} />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  placeholder="you@example.com"
                  style={{ width:'100%', background:'rgba(15,30,20,0.8)', border:'1px solid var(--border)', color:'var(--text-primary)', borderRadius:12, padding:'14px 16px 14px 44px', fontSize:15, outline:'none', fontFamily:'inherit', transition:'border-color .2s' }}
                  onFocus={e  => e.currentTarget.style.borderColor='var(--border-hover)'}
                  onBlur={e   => e.currentTarget.style.borderColor='var(--border)'}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label style={{ display:'block', fontSize:13, fontWeight:600, color:'var(--text-secondary)', marginBottom:8, letterSpacing:'0.04em' }}>PASSWORD</label>
              <div style={{ position:'relative' }}>
                <Lock size={16} color="var(--text-muted)" style={{ position:'absolute', left:16, top:'50%', transform:'translateY(-50%)', pointerEvents:'none' }} />
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  style={{ width:'100%', background:'rgba(15,30,20,0.8)', border:'1px solid var(--border)', color:'var(--text-primary)', borderRadius:12, padding:'14px 16px 14px 44px', fontSize:15, outline:'none', fontFamily:'inherit', transition:'border-color .2s' }}
                  onFocus={e  => e.currentTarget.style.borderColor='var(--border-hover)'}
                  onBlur={e   => e.currentTarget.style.borderColor='var(--border)'}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary"
              style={{ width:'100%', padding:'15px', fontSize:15, marginTop:8, opacity: loading ? 0.7 : 1 }}
            >
              {loading ? (
                <span style={{ display:'flex', alignItems:'center', gap:8, justifyContent:'center' }}>
                  <span style={{ width:16, height:16, border:'2px solid rgba(255,255,255,0.3)', borderTopColor:'white', borderRadius:'50%', display:'inline-block', animation:'spin-slow .8s linear infinite' }} />
                  Signing in…
                </span>
              ) : 'Sign In'}
            </button>
          </form>

          <p style={{ textAlign:'center', fontSize:14, color:'var(--text-muted)', marginTop:28 }}>
            Don't have an account?{' '}
            <Link href="/register" style={{ color:'var(--green-bright)', fontWeight:600 }}>Sign up free</Link>
          </p>
        </div>
      </div>
    </div>
  );
}