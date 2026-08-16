"use client";

import { useEffect, useState } from "react";
import { LogOut } from "lucide-react";
import { supabase } from "@/lib/supabaseClient";
import LoginForm from "@/components/admin/LoginForm";
import DishForm from "@/components/admin/DishForm";
import DishList from "@/components/admin/DishList";

export default function AdminPage() {
  const [session, setSession] = useState(undefined);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => listener.subscription.unsubscribe();
  }, []);

  if (session === undefined) {
    return <div className="auth-page"><div className="auth-card"><h1>ЗАГРУЗКА...</h1></div></div>;
  }

  if (!session) return <LoginForm />;

  return (
    <div className="admin-shell">
      <header className="admin-top">
        <div className="container admin-top-inner">
          <div className="admin-title">
            <span className="brand-mark">7</span>
            <h1>Rise & Dine / ПАНЕЛЬ МЕНЮ</h1>
          </div>
          <button className="btn-sketch" onClick={() => supabase.auth.signOut()}>
            <LogOut size={16} /> Выйти
          </button>
        </div>
      </header>
      <main className="container admin-main">
        <DishForm onCreated={() => setRefreshKey((v) => v + 1)} />
        <section>
          <div className="admin-card">
            <h2>ВСЕ БЛЮДА</h2>
            <p style={{marginTop:6, fontSize:13, opacity:.6}}>Управляй наличием — изменения сразу видны на сайте.</p>
            <DishList refreshKey={refreshKey} />
          </div>
        </section>
      </main>
    </div>
  );
}
