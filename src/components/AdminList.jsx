import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../supabaseClient';

/**
 * Read + Delete list. Delete is protected by RLS (authed only).
 */
export default function AdminList() {
  const [rows, setRows] = useState([]);

  const load = async () => {
    const { data } = await supabase.from('truck').select('id, model, tagline, image').order('created_at', { ascending:false });
    setRows(data ?? []);
  };

  useEffect(() => { load(); }, []);

  const onDelete = async (id) => {
    if (!confirm('Delete this record?')) return;
    const { error } = await supabase.from('truck').delete().eq('id', id);
    if (error) alert(error.message);
    await load();
  };

  return (
    <div className="card">
      <table className="table">
        <thead>
          <tr><th>Model</th><th>Tagline</th><th>Image</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {rows.map(r => (
            <tr key={r.id}>
              <td>{r.model}</td>
              <td>{r.tagline}</td>
              <td>{r.image ? <span className="badge">yes</span> : '—'}</td>
              <td>
                <Link className="link" to={`/admin/edit/${r.id}`}>Edit</Link>
                {' '}
                <button className="btn" onClick={() => onDelete(r.id)}>Delete</button>
              </td>
            </tr>
          ))}
          {rows.length === 0 && <tr><td colSpan="4">No rows yet.</td></tr>}
        </tbody>
      </table>
    </div>
  );
}