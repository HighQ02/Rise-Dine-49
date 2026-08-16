"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { LogIn } from "lucide-react";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);
    if (signInError) setError("Неверный email или пароль.");
  }

  return (
    <main className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <span className="brand-mark">49</span>
        </div>
        <h1>
          ВХОД
          <br />
          ДЛЯ ПЕРСОНАЛА
        </h1>
        <p>Управление меню 49</p>
        <form onSubmit={handleSubmit}>
          <label>
            Email
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </label>
          <label>
            Пароль
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </label>
          {error && <div className="auth-error">{error}</div>}
          <button className="btn-sketch" disabled={loading}>
            {loading ? (
              "Входим..."
            ) : (
              <>
                Войти <LogIn size={16} />
              </>
            )}
          </button>
        </form>
      </div>
    </main>
  );
}
