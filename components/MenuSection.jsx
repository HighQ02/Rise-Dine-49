"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import DishCard from "./DishCard";

const CATEGORIES = [
  { key: "all", label: "Всё меню" },
  { key: "breakfast", label: "Завтраки" },
  { key: "mains", label: "Горячее" },
  { key: "bakery", label: "Выпечка" },
  { key: "coffee", label: "Кофе" },
];

export default function MenuSection() {
  const [dishes, setDishes] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    async function load() {
      const { data, error: fetchError } = await supabase.from("dishes").select("*").eq("is_available", true).order("created_at", { ascending: false });
      if (!mounted) return;
      if (fetchError) setError(fetchError.message); else setDishes(data ?? []);
      setLoading(false);
    }
    load();
    const channel = supabase.channel("public-dishes-redesign").on("postgres_changes", {event:"*", schema:"public", table:"dishes"}, load).subscribe();
    return () => { mounted = false; supabase.removeChannel(channel); };
  }, []);

  const filtered = useMemo(() => activeCategory === "all" ? dishes : dishes.filter((d) => d.category === activeCategory), [dishes, activeCategory]);

  return (
    <div>
      <div className="filter-bar">
        <div className="container filter-inner">
          {CATEGORIES.map((cat) => <button key={cat.key} className={`filter-btn ${activeCategory === cat.key ? "active" : ""}`} onClick={() => setActiveCategory(cat.key)}>{cat.label}</button>)}
        </div>
      </div>
      <div className="container section" style={{paddingTop:45}}>
        {loading && <div className="menu-grid">{Array.from({length:8}).map((_,i)=><div key={i} className="menu-card" style={{height:390, opacity:.35}}/>)}</div>}
        {!loading && error && <div className="admin-card">Не удалось загрузить меню: {error}</div>}
        {!loading && !error && filtered.length === 0 && <div className="admin-card">В этой категории пока пусто ✦</div>}
        {!loading && !error && filtered.length > 0 && <div className="menu-grid">{filtered.map((dish)=><DishCard key={dish.id} dish={dish}/>)}</div>}
      </div>
    </div>
  );
}
