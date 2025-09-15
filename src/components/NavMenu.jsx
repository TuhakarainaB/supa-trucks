// src/components/NavMenu.jsx
import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { supabase } from '../supabaseClient';

export default function NavMenu() {
  const [items, setItems] = useState([]);
  const { pathname } = useLocation();

  // load all models
  const load = async () => {
    const { data, error } = await supabase
      .from('truck')
      .select('id, model')
      .order('model', { ascending: true });

    if (error) {
      console.error(error);
      return;
    }

    // guard against null/empty models
    setItems((data ?? []).filter(r => r.model && r.model.trim().length));
  };

  useEffect(() => {
    load();

    // subscribe to changes so the menu stays in sync
    const channel = supabase
      .channel('truck-menu')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'truck' },
        () => load()
      )
      .subscribe();

    // cleanup on unmount
    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <div>
      <h3 style={{ marginTop: 0 }}>Models</h3>
      <ul
        style={{
          listStyle: 'none',
          padding: 0,
          margin: 0,
          maxHeight: '70vh',
          overflow: 'auto',
          paddingRight: 4
        }}
      >
        {items.map(t => (
          <li key={t.id} style={{ marginBottom: 8 }}>
            <Link
              className="link"
              to={`/truck/${t.id}`}
              aria-current={pathname === `/truck/${t.id}` ? 'page' : undefined}
            >
              {t.model}
            </Link>
          </li>
        ))}
        {items.length === 0 && <li className="label">No models yet.</li>}
      </ul>
    </div>
  );
}