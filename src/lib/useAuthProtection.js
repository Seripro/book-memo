"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

export function useAuthProtection(requireAuth = true) {
  const router = useRouter();
  const pathname = usePathname(); // パスを取得

  useEffect(() => {
    async function checkAuth() {
      // sessionを取得（ログインしているかどうか）
      const {
        data: { session },
      } = await supabase.auth.getSession();

      // 公開ページを定義
      const publicPaths = ["/login", "/signup"];
      // 今のページのpathが公開ページのpathかどうかを確認
      const isPublicPath = publicPaths.some((path) =>
        pathname.startsWith(path),
      );

      // 未認証かつ非公開ページ
      if (!session && !isPublicPath && requireAuth) {
        router.push("/login");
      }

      // 認証済みでログインページ
      if (session && isPublicPath) {
        router.push("/");
      }
    }

    checkAuth();
  }, [pathname, router, requireAuth]);
}
