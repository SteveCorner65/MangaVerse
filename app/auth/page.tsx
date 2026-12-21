"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

type AuthMode = "signin" | "signup";

export default function AuthPage() {
  const [mode, setMode] = useState<AuthMode>("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("confirmed") === "1") {
      setMessage("تم تأكيد بريدك الإلكتروني بنجاح. يمكنك تسجيل الدخول الآن.");
    } else if (params.get("error")) {
      setIsError(true);
      setMessage("تعذر تأكيد البريد الإلكتروني أو انتهت صلاحية الرابط. اطلب رابطاً جديداً وحاول مرة أخرى.");
    }
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setIsError(false);

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || password.length < 8) {
      setIsError(true);
      setMessage("أدخل بريداً إلكترونياً صحيحاً وكلمة مرور من 8 أحرف على الأقل.");
      return;
    }

    setLoading(true);
    try {
      const supabase = createSupabaseBrowserClient();

      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email: cleanEmail,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          },
        });
        if (error) throw error;

        if (data.session) {
          window.location.assign("/dashboard");
          return;
        }
        setMessage("تم إنشاء طلب التسجيل. افحص بريدك الإلكتروني واضغط رابط التأكيد لإكمال إنشاء الحساب.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password,
        });
        if (error) throw error;
        window.location.assign("/dashboard");
        return;
      }
    } catch (error) {
      setIsError(true);
      setMessage(error instanceof Error ? error.message : "حدث خطأ غير متوقع. حاول مرة أخرى.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-shell">
      <section className="auth-card">
        <Link className="brand auth-brand" href="/" aria-label="MangaVerse الرئيسية">
          <span className="brand-mark">M</span>
          <span>Manga<span className="brand-accent">Verse</span></span>
        </Link>

        <h1>{mode === "signup" ? "أنشئ حسابك" : "مرحباً بعودتك"}</h1>
        <p className="auth-subtitle">
          {mode === "signup"
            ? "خطوة بسيطة تفصلك عن تجربة MangaVerse."
            : "سجّل الدخول للمتابعة إلى حسابك."}
        </p>

        <div className="auth-tabs" role="tablist" aria-label="نوع الحساب">
          <button
            className={`auth-tab ${mode === "signup" ? "active" : ""}`}
            type="button"
            role="tab"
            aria-selected={mode === "signup"}
            onClick={() => { setMode("signup"); setMessage(""); setIsError(false); }}
          >
            إنشاء حساب
          </button>
          <button
            className={`auth-tab ${mode === "signin" ? "active" : ""}`}
            type="button"
            role="tab"
            aria-selected={mode === "signin"}
            onClick={() => { setMode("signin"); setMessage(""); setIsError(false); }}
          >
            تسجيل الدخول
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="auth-field">
            البريد الإلكتروني
            <input
              type="email"
              name="email"
              autoComplete="email"
              placeholder="name@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>
          <label className="auth-field">
            كلمة المرور
            <input
              type="password"
              name="password"
              autoComplete={mode === "signup" ? "new-password" : "current-password"}
              placeholder="8 أحرف على الأقل"
              minLength={8}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>
          <button className="primary-button auth-submit" type="submit" disabled={loading}>
            {loading ? "يرجى الانتظار..." : mode === "signup" ? "إنشاء الحساب" : "دخول"}
          </button>
        </form>

        {message && (
          <p className={`auth-message ${isError ? "error" : ""}`} role="status">
            {message}
          </p>
        )}

        <Link className="auth-home" href="/">العودة إلى الصفحة الرئيسية</Link>
      </section>
    </main>
  );
}
