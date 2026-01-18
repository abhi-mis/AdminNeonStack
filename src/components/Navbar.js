'use client';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { LogOut, LayoutDashboard } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function Navbar() {
    const router = useRouter();

    const handleLogout = async () => {
        await signOut(auth);
        router.push('/login');
    };

    return (
        <nav style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '1rem 2rem',
            borderBottom: '1px solid var(--border)',
            background: 'rgba(30, 41, 59, 0.5)',
            backdropFilter: 'blur(10px)',
            position: 'sticky',
            top: 0,
            zIndex: 10
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{
                    width: '32px', height: '32px',
                    background: 'var(--primary)',
                    borderRadius: '8px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                    <LayoutDashboard color="white" size={20} />
                </div>
                <h1 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Neon Admin</h1>
            </div>
            <button className="btn btn-ghost" onClick={handleLogout}>
                <LogOut size={18} />
                Logout
            </button>
        </nav>
    );
}
