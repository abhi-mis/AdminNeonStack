'use client';
import { X, Mail, User, Briefcase, Calendar } from 'lucide-react';

export default function MessageModal({ contact, onClose }) {
    if (!contact) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Message Details</h2>
                    <button className="btn btn-ghost" style={{ padding: '0.5rem' }} onClick={onClose}>
                        <X size={20} />
                    </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <User size={18} className="text-muted-foreground" style={{ color: 'var(--muted-foreground)' }} />
                        <span style={{ fontWeight: '500' }}>{contact.name}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <Mail size={18} className="text-muted-foreground" style={{ color: 'var(--muted-foreground)' }} />
                        <a href={`mailto:${contact.email}`} style={{ color: 'var(--primary)', textDecoration: 'none' }}>{contact.email}</a>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <Briefcase size={18} className="text-muted-foreground" style={{ color: 'var(--muted-foreground)' }} />
                        <span className="badge">{contact.projectType}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <Calendar size={18} className="text-muted-foreground" style={{ color: 'var(--muted-foreground)' }} />
                        <span style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)' }}>
                            {contact.createdAt?.seconds ? new Date(contact.createdAt.seconds * 1000).toLocaleString() : 'N/A'}
                        </span>
                    </div>

                    <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
                        <p style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>{contact.message}</p>
                    </div>
                </div>

                <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
                    <button className="btn btn-primary" onClick={onClose}>Close</button>
                </div>
            </div>
        </div>
    );
}
