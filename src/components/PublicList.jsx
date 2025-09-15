import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../supabaseClient';

/**
 * Home page: simple grid list of trucks (model + tagline).
 * Users can click through to see the full record.
 */
export default function PublicList() {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    (async () => {
      const { data, error } = await supabase
        .from('truck')
        .select('id, model, tagline, image')
        .order('model', { ascending: true });
      if (!error) setRows(data ?? []);
    })();
  }, []);

  return (
    <div>
      <h2 style={{marginTop:0}}>Browse Trucks</h2>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
        {rows.map(r => (
          <Link key={r.id} className="card link" to={`/truck/${r.id}`} style={{ display: 'block' }}>
            {r.image && <img src={r.image} alt={r.model} style={{ width:'100%', borderRadius:12, marginBottom:10 }} />}
            <div style={{ fontWeight:700 }}>{r.model}</div>
            <div className="badge">{r.tagline || '—'}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}