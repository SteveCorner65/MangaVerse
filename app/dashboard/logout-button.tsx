"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function LogoutButton() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleLogout() {
    setLoading(true);
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.auth.signOut();
    setLoading(false);

    if (error) {
      window.alert("تعذر تسجيل الخروج. حاول مرة أخرى.");
      return;
    }

    router.replace("/auth");
    router.refresh();
  }

  return (
    <button className="primary-button auth-submit dashboard-logout" onClick={handleLogout} disabled={loading} type="button">
      {loading ? "جارٍ تسجيل الخروج..." : "تسجيل الخروج"}
    </button>
  );
}
