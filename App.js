import React, { useState, useEffect } from 'react';

function App() {
  const [leads, setLeads] = useState([]);
  const [selectedLead, setSelectedLead] = useState(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [source, setSource] = useState('');
  const [newNote, setNewNote] = useState('');

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = () => {
    fetch('http://localhost:5000/api/leads')
      .then(res => res.json())
      .then(data => setLeads(data));
  };

  const handleAddLead = (e) => {
    e.preventDefault();
    fetch('http://localhost:5000/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, source })
    })
    .then(res => res.json())
    .then(() => {
      fetchLeads();
      setName(''); setEmail(''); setSource('');
    });
  };

  const handleStatusChange = (id, status) => {
    fetch(`http://localhost:5000/api/leads/${id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    }).then(() => fetchLeads());
  };

  const handleAddNote = (id) => {
    fetch(`http://localhost:5000/api/leads/${id}/notes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ note: newNote })
    })
    .then(res => res.json())
    .then(updated => {
      setSelectedLead(updated);
      setNewNote('');
      fetchLeads();
    });
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial', backgroundColor: '#f0f4f8', minHeight: '100vh' }}>
      <h1 style={{ color: '#1a365d', textAlign: 'center' }}>Client Lead Management System (Mini CRM)</h1>
      
      <form onSubmit={handleAddLead} style={{ marginBottom: '30px', padding: '20px', background: '#ffffff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', maxWidth: '500px', margin: '0 auto 30px auto' }}>
        <h3 style={{ marginTop: 0 }}>Add New Lead</h3>
        <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} required style={{ width: '95%', padding: '8px', marginBottom: '10px', borderRadius: '4px', border: '1px solid #ccc' }} />
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required style={{ width: '95%', padding: '8px', marginBottom: '10px', borderRadius: '4px', border: '1px solid #ccc' }} />
        <input type="text" placeholder="Source (e.g. Website)" value={source} onChange={e => setSource(e.target.value)} required style={{ width: '95%', padding: '8px', marginBottom: '15px', borderRadius: '4px', border: '1px solid #ccc' }} />
        <button type="submit" style={{ background: '#2b6cb0', color: 'white', border: 'none', padding: '10px 15px', borderRadius: '4px', cursor: 'pointer', width: '100%' }}>Add Lead</button>
      </form>

      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
        <div style={{ flex: 2, minWidth: '400px', background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h3>Active Leads Database</h3>
          <table border="0" cellPadding="12" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: '#edf2f7', borderBottom: '2px solid #cbd5e0' }}>
                <th>Name</th>
                <th>Email</th>
                <th>Source</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {leads.map(lead => (
                <tr key={lead.id} onClick={() => setSelectedLead(lead)} style={{ cursor: 'pointer', borderBottom: '1px solid #e2e8f0' }}>
                  <td>{lead.name}</td>
                  <td>{lead.email}</td>
                  <td>{lead.source}</td>
                  <td>
                    <span style={{ 
                      padding: '4px 8px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold',
                      background: lead.status === 'converted' ? '#c6f6d5' : lead.status === 'contacted' ? '#feebc8' : '#e2e8f0',
                      color: lead.status === 'converted' ? '#22543d' : lead.status === 'contacted' ? '#744210' : '#4a5568'
                    }}>
                      {lead.status.toUpperCase()}
                    </span>
                  </td>
                  <td>
                    <select value={lead.status} onChange={(e) => handleStatusChange(lead.id, e.target.value)} onClick={(e) => e.stopPropagation()}>
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="converted">Converted</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {selectedLead && (
          <div style={{ flex: 1, minWidth: '280px', border: '1px solid #e2e8f0', padding: '20px', background: '#ffffff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <h3 style={{ color: '#2b6cb0', marginTop: 0 }}>Lead Details View</h3>
            <p><strong>Name:</strong> {selectedLead.name}</p>
            <p><strong>Email:</strong> {selectedLead.email}</p>
            
            <h4 style={{ borderTop: '1px solid #e2e8f0', paddingTop: '15px' }}>Timeline Notes</h4>
            <ul>
              {selectedLead.notes.map((note, index) => <li key={index}>{note}</li>)}
            </ul>
            
            <div style={{ marginTop: '15px', display: 'flex', gap: '5px' }}>
              <input type="text" value={newNote} onChange={e => setNewNote(e.target.value)} placeholder="Type log..." style={{ flex: 1, padding: '6px' }} />
              <button onClick={() => handleAddNote(selectedLead.id)}>Save</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;