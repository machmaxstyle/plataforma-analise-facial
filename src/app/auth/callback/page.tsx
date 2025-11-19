"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Loader2 } from "lucide-react";

export default function AuthCallback() {
  const router = useRouter();

  useEffect(() => {
    const handleCallback = async () => {
      try {
        // Verifica se há um usuário autenticado
        const { data: { session }, error } = await supabase.auth.getSession();

        if (error) {
          console.error('Erro ao obter sessão:', error);
          router.push('/');
          return;
        }

        if (session) {
          // Usuário autenticado com sucesso, redireciona para a página principal
          router.push('/?authenticated=true');
        } else {
          // Sem sessão, volta para a landing page
          router.push('/');
        }
      } catch (error) {
        console.error('Erro no callback:', error);
        router.push('/');
      }
    };

    handleCallback();
  }, [router]);

  return (
    <div className="min-h-screen bg-[#111111] flex items-center justify-center">
      <div className="text-center">
        <Loader2 className="w-12 h-12 text-cyan-400 animate-spin mx-auto mb-4" />
        <p className="text-white text-xl">Autenticando...</p>
      </div>
    </div>
  );
}
