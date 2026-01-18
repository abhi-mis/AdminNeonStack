'use client';
import { AlertTriangle } from 'lucide-react';

export default function ConfirmDeleteModal({ isOpen, onClose, onConfirm, contactName }) {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '400px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '1rem' }}>
                    <div style={{
                        width: '48px', height: '48px',
                        background: 'rgba(239, 68, 68, 0.1)',
                        color: 'var(--danger)',
                        borderRadius: '50%',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                        <AlertTriangle size={24} />
                    </div>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Delete Contact?</h2>
                    <p style={{ color: 'var(--muted-foreground)' }}>
                        Are you sure you want to delete the message from <span style={{ color: 'var(--foreground)', fontWeight: '500' }}>{contactName}</span>?
                        This action cannot be undone.
                    </p>
                </div>

                <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    <button className="btn btn-ghost" onClick={onClose} style={{ width: '100%' }}>Cancel</button>
                    <button className="btn btn-danger" onClick={onConfirm} style={{ width: '100%' }}>Delete</button>
                </div>
            </div>
        </div>
    );
}
