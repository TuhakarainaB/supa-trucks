import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../supabaseClient';

/**
 * Full record view. Mobile-friendly, image on top, text below.
 */
export default function PublicDetail() {
  const { id } = useParams();
  const [row, setRow] = useState(null);

  useEffect(() => {
    (async () => {
      const { data, error } = await supabase
        .from('truck')
        .select('*')
        .eq('id', id)
        .single();
      if (!error) setRow(data);
    })();
  }, [id]);

  if (!row) return <p>Loading…</p>;

  return (
    <article>
      {row.image && <img src={row.image} alt={row.model} style={{ width: '100%', borderRadius: 14, marginBottom: 12 }} />}
      <h2 style={{marginTop:0}}>{row.model}</h2>
      {row.tagline && <p className="badge">{row.tagline}</p>}
      <p style={{ lineHeight: 1.6 }}>{row.content}</p>
      <p className="label">Created: {new Date(row.created_at).toLocaleString()}</p>
    </article>
  );
}