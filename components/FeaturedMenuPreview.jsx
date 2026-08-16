"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { supabase } from "@/lib/supabaseClient";
import DishCard from "./DishCard";

export default function FeaturedMenuPreview() {
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function load() {
      const { data } = await supabase.from("dishes").select("*").eq("is_available", true).order("created_at", { ascending: false }).limit(6);
      if (mounted) { setDishes(data ?? []); setLoading(false); }
    }
    load();
    return () => { mounted = false; };
  }, []);

  return (
    <section id="menu" className="menu-band section">
      <div className="container">
        <div className="menu-head">
          <div>
            <span className="hand-label orange">02 — меню</span>
            <h2 className="section-title">СЕГОДНЯ<br /><span>ХОЧЕТСЯ...</span></h2>
          </div>
          <div>
            <p>Листай, выбирай и не думай слишком долго — вкусное решение обычно очевидно.</p>
            <Link href="/menu" className="btn-sketch" style={{marginTop:18}}>Всё меню <ArrowRight size={17}/></Link>
          </div>
        </div>

        <div className="menu-grid">
          {loading && Array.from({length:3}).map((_,i) => <div key={i} className="menu-card" style={{height:420, opacity:.45}} />)}
          {!loading && dishes.length === 0 && <div className="menu-card" style={{gridColumn:"1 / -1", padding:30}}>Меню скоро появится здесь ✦</div>}
          {!loading && dishes.map((dish) => <DishCard key={dish.id} dish={dish} />)}
        </div>
      </div>
    </section>
  );
}
