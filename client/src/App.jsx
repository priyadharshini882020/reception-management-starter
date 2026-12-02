import { useState } from 'react';
import axios from 'axios';

export default function App() {
  const [memberId, setMemberId] = useState('');
  const [member, setMember] = useState(null);
  const [entryType, setEntryType] = useState('Late Entry');
  const [remarks, setRemarks] = useState('');
  const [status, setStatus] = useState('');

  const handleLookup = async () => {
    try {
      const { data } = await axios.get(`http://localhost:5000/api/members/${memberId}`);
      setMember(data);
      setStatus('');
    } catch {
      setMember(null);
      setStatus('ID not found');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!member) return;
    await axios.post('http://localhost:5000/api/logs', {
      member_id: member.member_id,
      entry_type: entryType,
      remarks,
    });
    setRemarks('');
    setStatus('Entry logged successfully!');
  };

  return (
    <div style={{ maxWidth: 480, margin: '2rem auto', fontFamily: 'sans-serif' }}>
      <h2>Reception Desk Entry</h2>
      <div style={{ display: 'flex', gap: 8 }}>
        <input
          placeholder="Enter ID (e.g. MEM101)"
          value={memberId}
          onChange={(e) => setMemberId(e.target.value)}
        />
        <button type="button" onClick={handleLookup}>Lookup</button>
      </div>

      {member && (
        <form onSubmit={handleSubmit} style={{ marginTop: 16 }}>
          <p><strong>Name:</strong> {member.full_name} ({member.department})</p>
          <select value={entryType} onChange={(e) => setEntryType(e.target.value)}>
            <option>Late Entry</option>
            <option>Permission</option>
            <option>Visitor</option>
          </select>
          <input
            placeholder="Remarks"
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            style={{ display: 'block', margin: '8px 0', width: '100%' }}
          />
          <button type="submit">Save Entry</button>
        </form>
      )}
      {status && <p>{status}</p>}
    </div>
  );
}
