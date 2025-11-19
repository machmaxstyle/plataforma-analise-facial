"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, Chrome, Apple, ArrowRight, Sparkles } from "lucide-react";

interface OnboardingFlowProps {
  onComplete: (data: any) => void;
}

export default function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [step, setStep] = useState<"auth" | "profile">("auth");
  const [authMethod, setAuthMethod] = useState<"email" | "google" | "apple" | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    goals: [] as string[]
  });

  const handleAuthMethod = (method: "email" | "google" | "apple") => {
    setAuthMethod(method);
    if (method === "google" || method === "apple") {
      // Simular autenticação OAuth
      setTimeout(() => {
        setStep("profile");
      }, 1000);
    } else {
      setStep("profile");
    }
  };

  const handleComplete = () => {
    onComplete(formData);
  };

  const goals = [
    "Melhorar aparência geral",
    "Definir mandíbula",
    "Cuidados com a pele",
    "Estilo e grooming",
    "Ganhar confiança"
  ];

  const toggleGoal = (goal: string) => {
    setFormData(prev => ({
      ...prev,
      goals: prev.goals.includes(goal)
        ? prev.goals.filter(g => g !== goal)
        : [...prev.goals, goal]
    }));
  };

  if (step === "auth") {
    return (
      <div className="min-h-screen bg-[#111111] flex items-center justify-center p-4">
        <Card className="w-full max-w-md bg-[#2F2F2F] border-gray-700 backdrop-blur-sm p-8 shadow-2xl">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-3 mb-4">
              <Sparkles className="w-10 h-10 text-cyan-400" />
              <h1 className="text-3xl font-bold text-white">
                MACHMAX
              </h1>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Bem-vindo</h2>
            <p className="text-gray-300">Escolha como deseja continuar</p>
          </div>

          <div className="space-y-3">
            <Button
              onClick={() => handleAuthMethod("google")}
              className="w-full bg-white hover:bg-gray-100 text-gray-900 py-6 text-base font-medium shadow-lg hover:shadow-xl transition-all"
            >
              <Chrome className="w-5 h-5 mr-2" />
              Continuar com Google
            </Button>

            <Button
              onClick={() => handleAuthMethod("apple")}
              className="w-full bg-black hover:bg-gray-900 text-white py-6 text-base font-medium shadow-lg hover:shadow-xl transition-all border border-gray-700"
            >
              <Apple className="w-5 h-5 mr-2" />
              Continuar com Apple
            </Button>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-600"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-[#2F2F2F] text-gray-400 font-medium">ou</span>
              </div>
            </div>

            <Button
              onClick={() => handleAuthMethod("email")}
              className="w-full bg-cyan-600 hover:bg-cyan-700 text-white py-6 text-base font-medium shadow-lg hover:shadow-xl transition-all border-2 border-cyan-500/50"
            >
              <Mail className="w-5 h-5 mr-2" />
              Continuar com Email
            </Button>
          </div>

          <p className="text-center text-sm text-gray-400 mt-6">
            Ao continuar, você concorda com nossos Termos de Uso e Política de Privacidade
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#111111] flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl bg-[#2F2F2F] border-gray-700 backdrop-blur-sm p-8 shadow-2xl">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Complete seu perfil</h2>
          <p className="text-gray-300">Vamos personalizar sua experiência</p>
        </div>

        <div className="space-y-6">
          <div>
            <Label htmlFor="name" className="text-white mb-2 block font-medium">Nome completo</Label>
            <Input
              id="name"
              placeholder="Seu nome"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="bg-[#111111] border-gray-600 text-white placeholder:text-gray-400 focus:border-cyan-500 focus:ring-cyan-500/20"
            />
          </div>

          {authMethod === "email" && (
            <div>
              <Label htmlFor="email" className="text-white mb-2 block font-medium">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="seu@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="bg-[#111111] border-gray-600 text-white placeholder:text-gray-400 focus:border-cyan-500 focus:ring-cyan-500/20"
              />
            </div>
          )}

          <div>
            <Label htmlFor="age" className="text-white mb-2 block font-medium">Idade</Label>
            <Input
              id="age"
              type="number"
              placeholder="25"
              value={formData.age}
              onChange={(e) => setFormData({ ...formData, age: e.target.value })}
              className="bg-[#111111] border-gray-600 text-white placeholder:text-gray-400 focus:border-cyan-500 focus:ring-cyan-500/20"
            />
          </div>

          <div>
            <Label className="text-white mb-3 block font-medium">Quais são seus objetivos?</Label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {goals.map((goal) => (
                <button
                  key={goal}
                  onClick={() => toggleGoal(goal)}
                  className={`p-4 rounded-lg border-2 transition-all text-left font-medium ${
                    formData.goals.includes(goal)
                      ? "border-cyan-500 bg-cyan-500/20 text-cyan-400 shadow-lg shadow-cyan-500/20"
                      : "border-gray-600 bg-[#111111] text-gray-300 hover:border-gray-500 hover:bg-[#2F2F2F]"
                  }`}
                >
                  {goal}
                </button>
              ))}
            </div>
          </div>

          <Button
            onClick={handleComplete}
            disabled={!formData.name || !formData.age || formData.goals.length === 0}
            className="w-full bg-cyan-600 hover:bg-cyan-700 text-white py-6 text-base font-bold shadow-xl hover:shadow-2xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continuar
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </Card>
    </div>
  );
}
