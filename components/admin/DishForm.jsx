"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Upload, Plus } from "lucide-react";

const CATEGORY_OPTIONS = [
  { value:"breakfast", label:"Завтраки" },
  { value:"mains", label:"Горячие блюда" },
  { value:"bakery", label:"Выпечка" },
  { value:"coffee", label:"Кофе" },
];
const EMPTY_FORM = { title:"", description:"", price:"", category:"mains" };

export default function DishForm({ onCreated }) {
  const [form,setForm]=useState(EMPTY_FORM); const [file,setFile]=useState(null); const [preview,setPreview]=useState(null); const [saving,setSaving]=useState(false); const [error,setError]=useState(null);
  function change(field,value){setForm((prev)=>({...prev,[field]:value}));}
  function choose(e){const f=e.target.files?.[0]; if(!f)return; setFile(f); setPreview(URL.createObjectURL(f));}
  async function uploadPhoto(id){ if(!file)return null; const ext=file.name.split('.').pop(); const path=`${id}-${Date.now()}.${ext}`; const {error}=await supabase.storage.from('dish-photos').upload(path,file,{upsert:true}); if(error)throw error; return supabase.storage.from('dish-photos').getPublicUrl(path).data.publicUrl; }
  async function submit(e){e.preventDefault();setSaving(true);setError(null);try{const {data:inserted,error:insertError}=await supabase.from('dishes').insert({title:form.title.trim(),description:form.description.trim(),price:Number(form.price),category:form.category,is_available:true}).select().single();if(insertError)throw insertError;let image_url=null;if(file){image_url=await uploadPhoto(inserted.id);const {error}=await supabase.from('dishes').update({image_url}).eq('id',inserted.id);if(error)throw error;}setForm(EMPTY_FORM);setFile(null);setPreview(null);onCreated?.({...inserted,image_url});}catch(err){setError(err.message||'Не удалось сохранить блюдо.');}finally{setSaving(false);}}
  return (
    <section className="admin-card">
      <h2>НОВОЕ БЛЮДО ✦</h2>
      <form className="admin-form" onSubmit={submit}>
        <label>Название<input required value={form.title} onChange={(e)=>change('title',e.target.value)} placeholder="Боул с лососем" /></label>
        <label>Описание<textarea rows="4" value={form.description} onChange={(e)=>change('description',e.target.value)} /></label>
        <label>Цена, ₸<input required type="number" min="0" value={form.price} onChange={(e)=>change('price',e.target.value)} /></label>
        <label>Категория<select value={form.category} onChange={(e)=>change('category',e.target.value)}>{CATEGORY_OPTIONS.map((o)=><option key={o.value} value={o.value}>{o.label}</option>)}</select></label>
        <label>Фото<label className="btn-sketch" style={{cursor:'pointer'}}><Upload size={16}/>{file ? file.name : 'Выбрать фото'}<input type="file" accept="image/*" onChange={choose} hidden /></label></label>
        {preview && <img src={preview} alt="Предпросмотр" style={{width:'100%',height:180,objectFit:'cover',border:'3px solid var(--ink)',borderRadius:12}} />}
        {error && <div className="auth-error">{error}</div>}
        <button className="btn-sketch primary" disabled={saving}><Plus size={17}/>{saving ? 'Сохраняем...' : 'Добавить блюдо'}</button>
      </form>
    </section>
  );
}
