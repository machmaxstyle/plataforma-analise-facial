"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Crown, Check, X, Zap } from "lucide-react";

interface PricingPlansProps {
  onSelectPlan: (plan: "free" | "starter" | "pro") => void;
  currentPlan?: "free" | "starter" | "pro";
}

export default function PricingPlans({ onSelectPlan, currentPlan = "free" }: PricingPlansProps) {
  const plans = [
    {
      id: "free" as const,
      name: "Free",
      price: "R$ 0",
      period: "/mês",
      description: "Para experimentar o MACHMAX",
      icon: Zap,
      color: "from-gray-500 to-gray-600",
      features: [
        { text: "1 análise gratuita", included: true },
        { text: "Score geral visível", included: true },
        { text: "Métricas detalhadas", included: false },
        { text: "Análise por categoria", included: false },
        { text: "Recomendações personalizadas", included: false },
        { text: "Histórico de evolução", included: false },
        { text: "Simulador de transformação", included: false },
        { text: "Comunidade exclusiva", included: false }
      ],
      cta: "Plano Atual",
      popular: false
    },
    {
      id: "starter" as const,
      name: "Starter",
      price: "R$ 29,90",
      period: "/mês",
      description: "Para quem quer começar a evoluir",
      icon: Zap,
      color: "from-cyan-500 to-blue-600",
      features: [
        { text: "5 análises por mês", included: true },
        { text: "Score completo visível", included: true },
        { text: "Métricas detalhadas", included: true },
        { text: "Análise por categoria (borrada)", included: true },
        { text: "Recomendações básicas", included: true },
        { text: "Histórico de evolução", included: true },
        { text: "Simulador de transformação", included: false },
        { text: "Comunidade exclusiva", included: false }
      ],
      cta: "Assinar Starter",
      popular: true
    },
    {
      id: "pro" as const,
      name: "Pro",
      price: "R$ 49,90",
      period: "/mês",
      description: "Para máxima evolução estética",
      icon: Crown,
      color: "from-yellow-500 to-orange-600",
      features: [
        { text: "Análises ilimitadas", included: true },
        { text: "Score completo visível", included: true },
        { text: "Métricas detalhadas", included: true },
        { text: "Análise completa por categoria", included: true },
        { text: "Recomendações avançadas", included: true },
        { text: "Histórico de evolução", included: true },
        { text: "Simulador de transformação IA", included: true },
        { text: "Comunidade exclusiva", included: true }
      ],
      cta: "Assinar Pro",
      popular: false
    }
  ];

  return (
    <div className="space-y-8">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-4">
          Escolha Seu Plano
        </h2>
        <p className="text-xl text-gray-400">
          Desbloqueie todo o potencial do MACHMAX e acelere sua evolução estética
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {plans.map((plan) => {
          const Icon = plan.icon;
          const isCurrentPlan = currentPlan === plan.id;
          
          return (
            <Card 
              key={plan.id}
              className={`p-6 relative transition-all ${
                plan.popular 
                  ? "bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-cyan-500/50 scale-105" 
                  : "bg-slate-800/50 border-slate-700 hover:border-slate-600"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Mais Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <div className={`w-16 h-16 bg-gradient-to-br ${plan.color} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-sm text-gray-400 mb-4">{plan.description}</p>
                
                <div className="flex items-baseline justify-center mb-2">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-gray-400 ml-1">{plan.period}</span>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    {feature.included ? (
                      <Check className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                    ) : (
                      <X className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
                    )}
                    <span className={`text-sm ${feature.included ? "text-gray-300" : "text-gray-600"}`}>
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>

              <Button 
                onClick={() => onSelectPlan(plan.id)}
                disabled={isCurrentPlan}
                className={`w-full py-6 text-base font-medium ${
                  isCurrentPlan
                    ? "bg-slate-700 text-gray-400 cursor-not-allowed"
                    : plan.popular
                    ? "bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
                    : plan.id === "pro"
                    ? "bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-white"
                    : "bg-slate-700 hover:bg-slate-600 text-white"
                }`}
              >
                {isCurrentPlan ? (
                  <>
                    <Check className="w-5 h-5 mr-2" />
                    Plano Atual
                  </>
                ) : (
                  <>
                    {plan.id === "pro" && <Crown className="w-5 h-5 mr-2" />}
                    {plan.cta}
                  </>
                )}
              </Button>
            </Card>
          );
        })}
      </div>

      <Card className="bg-slate-800/50 border-slate-700 p-6 text-center max-w-4xl mx-auto">
        <p className="text-gray-300">
          <span className="font-bold text-white">Garantia de 7 dias:</span> Não ficou satisfeito? 
          Devolvemos 100% do seu dinheiro, sem perguntas.
        </p>
      </Card>
    </div>
  );
}
