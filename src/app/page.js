'use client';
import { useEffect, useState } from 'react';
import { collection, deleteDoc, doc, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import Navbar from '@/components/Navbar';
import { Search, Trash2, Eye, Filter } from 'lucide-react';
import MessageModal from '@/components/MessageModal';
import ConfirmDeleteModal from '@/components/ConfirmDeleteModal';
import { useAuth } from '@/context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  const [contacts, setContacts] = useState([]);
  const [filteredContacts, setFilteredContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const [selectedContact, setSelectedContact] = useState(null);
  const [contactToDelete, setContactToDelete] = useState(null);

  useEffect(() => {
    if (!user) return;

    const q = query(collection(db, "contacts"), orderBy("createdAt", "desc"));

    // Using onSnapshot for real-time updates
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setContacts(data);
      setFilteredContacts(data);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching contacts:", error);
      // If error (e.g. permission denied caught by rules before load), loading stops
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  useEffect(() => {
    if (!searchTerm) {
      setFilteredContacts(contacts);
      return;
    }
    const lower = searchTerm.toLowerCase();
    const filtered = contacts.filter(c =>
      c.name?.toLowerCase().includes(lower) ||
      c.email?.toLowerCase().includes(lower) ||
      c.projectType?.toLowerCase().includes(lower)
    );
    setFilteredContacts(filtered);
  }, [searchTerm, contacts]);

  const handleDelete = async () => {
    if (!contactToDelete) return;
    try {
      await deleteDoc(doc(db, "contacts", contactToDelete.id));
      setContactToDelete(null);
    } catch (error) {
      console.error("Error deleting document:", error);
      alert("Failed to delete contact.");
    }
  };

  const truncate = (str, n) => {
    return (str?.length > n) ? str.substr(0, n - 1) + '...' : str;
  };

  if (!user) return null;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--background)' }}>
      <Navbar />

      <main className="container">
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
          marginBottom: '2rem'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h2 style={{ fontSize: '1.875rem', fontWeight: '700', marginBottom: '0.5rem' }}>Overview</h2>
              <p style={{ color: 'var(--muted-foreground)' }}>Manage your contact messages.</p>
            </div>
          </div>

          <div className="card" style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Search size={20} className="text-muted-foreground" style={{ color: 'var(--muted-foreground)' }} />
            <input
              className="input"
              style={{ border: 'none', paddingLeft: 0, background: 'transparent', boxShadow: 'none' }}
              placeholder="Search by name, email, or project..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--muted-foreground)' }}>
            <div className="loader" style={{ margin: '0 auto 1rem' }}>Loading...</div>
            <p>Syncing data...</p>
          </div>
        ) : filteredContacts.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '4rem',
            background: 'var(--card)',
            borderRadius: 'var(--radius)',
            border: '1px solid var(--border)'
          }}>
            <div style={{
              width: '64px', height: '64px',
              background: 'var(--muted)',
              borderRadius: '50%',
              margin: '0 auto 1.5rem',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--muted-foreground)'
            }}>
              <Filter size={32} />
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem' }}>No contacts found</h3>
            <p style={{ color: 'var(--muted-foreground)' }}>
              {searchTerm ? `No results for "${searchTerm}"` : "You haven't received any messages yet."}
            </p>
          </div>
        ) : (
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Project Type</th>
                    <th>Message</th>
                    <th>Date</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredContacts.map(contact => (
                    <tr key={contact.id}>
                      <td style={{ fontWeight: '500' }}>{contact.name}</td>
                      <td>{contact.email}</td>
                      <td><span className="badge">{contact.projectType}</span></td>
                      <td style={{ maxWidth: '200px', color: 'var(--muted-foreground)', cursor: 'pointer' }} title={contact.message} onClick={() => setSelectedContact(contact)}>
                        {truncate(contact.message, 40)}
                      </td>
                      <td style={{ whiteSpace: 'nowrap', color: 'var(--muted-foreground)', fontSize: '0.75rem' }}>
                        {contact.createdAt?.seconds
                          ? new Date(contact.createdAt.seconds * 1000).toLocaleDateString()
                          : (contact.createdAt ? new Date(contact.createdAt).toLocaleDateString() : 'N/A')
                        }
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                          <button
                            className="btn btn-ghost"
                            style={{ padding: '0.5rem' }}
                            onClick={() => setSelectedContact(contact)}
                            title="View Details"
                          >
                            <Eye size={18} />
                          </button>
                          <button
                            className="btn btn-danger"
                            style={{ padding: '0.5rem', border: '1px solid transparent' }}
                            onClick={() => setContactToDelete(contact)}
                            title="Delete"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      <MessageModal
        contact={selectedContact}
        onClose={() => setSelectedContact(null)}
      />

      <ConfirmDeleteModal
        isOpen={!!contactToDelete}
        contactName={contactToDelete?.name}
        onClose={() => setContactToDelete(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
