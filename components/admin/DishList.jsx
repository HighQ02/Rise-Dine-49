"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Trash2 } from "lucide-react";

const LABELS={breakfast:'Завтрак',mains:'Горячее',bakery:'Выпечка',coffee:'Кофе'};

export default function DishList({refreshKey}){
  const [dishes,setDishes]=useState([]); const [loading,setLoading]=useState(true); const [busy,setBusy]=useState(null);
  useEffect(()=>{load();},[refreshKey]);
  async function load(){setLoading(true);const {data}=await supabase.from('dishes').select('*').order('created_at',{ascending:false});setDishes(data??[]);setLoading(false);}
  async function toggle(dish){setBusy(dish.id);const {error}=await supabase.from('dishes').update({is_available:!dish.is_available}).eq('id',dish.id);if(!error)setDishes(prev=>prev.map(d=>d.id===dish.id?{...d,is_available:!d.is_available}:d));setBusy(null);}
  async function remove(dish){if(!confirm(`Удалить «${dish.title}»?`))return;setBusy(dish.id);const {error}=await supabase.from('dishes').delete().eq('id',dish.id);if(!error)setDishes(prev=>prev.filter(d=>d.id!==dish.id));setBusy(null);}
  if(loading)return <div className="admin-list">{Array.from({length:4}).map((_,i)=><div key={i} className="admin-dish" style={{height:82,opacity:.35}} />)}</div>;
  if(!dishes.length)return <p style={{marginTop:18,opacity:.55}}>Пока нет блюд — добавь первое слева.</p>;
  return <div className="admin-list">{dishes.map(dish=><div className="admin-dish" key={dish.id}><div className="admin-dish-thumb">{dish.image_url&&<img src={dish.image_url} alt=""/>}</div><div className="admin-dish-main"><b>{dish.title}</b><small>{LABELS[dish.category]??dish.category} · {Number(dish.price).toLocaleString('ru-RU')} ₸</small></div><div className="admin-actions"><button className={`admin-small-btn ${dish.is_available?'active':''}`} disabled={busy===dish.id} onClick={()=>toggle(dish)}>{dish.is_available?'В наличии':'Скрыто'}</button><button className="admin-small-btn danger" disabled={busy===dish.id} onClick={()=>remove(dish)} aria-label={`Удалить ${dish.title}`}><Trash2 size={15}/></button></div></div>)}</div>;
}
