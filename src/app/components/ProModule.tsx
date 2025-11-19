"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Crown, Sparkles, Zap, Users, TrendingUp, Calendar, CheckCircle2, Lock } from "lucide-react";

export default function ProModule() {
  const proFeatures = [
    {
      icon: Sparkles,
      title: "Análises Ilimitadas",
      description: "Faça quantas análises quiser, quando quiser",
      color: "from-cyan-500 to-blue-600"
    },
    {
      icon: Zap,
      title: "Simulador de Transformação IA",
      description: "Veja como você ficaria após seguir as recomendações",
      color: "from-purple-500 to-pink-600"
    },
    {
      icon: Calendar,
      title: "Planos Personalizados 30/60/90 Dias",
      description: "Cronogramas detalhados com metas e acompanhamento",
      color: "from-emerald-500 to-teal-600"
    },
    {
      icon: TrendingUp,
      title: "Recomendações de Produtos",
      description: "Produtos específicos testados e aprovados",
      color: "from-orange-500 to-red-600"
    },
    {
      icon: Users,
      title: "Comunidade Exclusiva",
      description: "Acesso ao grupo privado com outros membros PRO",
      color: "from-indigo-500 to-purple-600"
    }
  ];

  const plans = [
    {
      name: "Mensal",
      price: "R$ 49,90",
      period: "/mês",
      savings: null,
      popular: false
    },
    {
      name: "Trimestral",
      price: "R$ 39,90",
      period: "/mês",
      savings: "Economize 20%",
      popular: true
    },
    {
      name: "Anual",
      price: "R$ 29,90",
      period: "/mês",
      savings: "Economize 40%",
      popular: false
    }
  ];

  const includedFeatures = [
    "Análises faciais ilimitadas",
    "Simulador de transformação IA",
    "Planos personalizados 30/60/90 dias",
    "Recomendações de produtos específicos",
    "Acesso à comunidade exclusiva",
    "Suporte prioritário",
    "Atualizações e novos recursos primeiro",
    "Comparações de progresso avançadas"
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 rounded-2xl border border-yellow-500/20 mb-6">
          <Crown className="w-8 h-8 text-yellow-400" />
          <h1 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            MACHMAX PRO
          </h1>
        </div>
        <h2 className="text-4xl font-bold text-white mb-4">
          Acelere Sua Evolução Estética
        </h2>
        <p className="text-xl text-gray-400">
          Ferramentas avançadas e suporte completo para maximizar seus resultados
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {proFeatures.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <Card key={index} className="bg-slate-800/50 border-slate-700 p-6 hover:bg-slate-800/70 transition-all group">
              <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <Icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </Card>
          );
        })}
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {plans.map((plan, index) => (
          <Card 
            key={index} 
            className={`p-6 relative ${
              plan.popular 
                ? "bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-cyan-500/50 scale-105" 
                : "bg-slate-800/50 border-slate-700"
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
              <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
              {plan.savings && (
                <span className="text-sm text-emerald-400 font-medium">{plan.savings}</span>
              )}
            </div>

            <div className="text-center mb-6">
              <div className="flex items-baseline justify-center">
                <span className="text-4xl font-bold text-white">{plan.price}</span>
                <span className="text-gray-400 ml-1">{plan.period}</span>
              </div>
              <p className="text-sm text-gray-500 mt-2">
                {plan.name === "Anual" && "Cobrado anualmente"}
                {plan.name === "Trimestral" && "Cobrado trimestralmente"}
                {plan.name === "Mensal" && "Sem compromisso"}
              </p>
            </div>

            <Button 
              className={`w-full py-6 text-base font-medium ${
                plan.popular
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
                  : "bg-slate-700 hover:bg-slate-600 text-white"
              }`}
            >
              <Crown className="w-5 h-5 mr-2" />
              Assinar {plan.name}
            </Button>
          </Card>
        ))}
      </div>

      {/* Included Features */}
      <Card className="bg-slate-800/50 border-slate-700 p-8 max-w-4xl mx-auto">
        <h3 className="text-2xl font-bold text-white mb-6 text-center">
          Tudo que está incluído no PRO
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {includedFeatures.map((feature, index) => (
            <div key={index} className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0" />
              <span className="text-gray-300">{feature}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Simulator Preview (Locked) */}
      <Card className="bg-slate-800/50 border-slate-700 p-8">
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-white mb-2">Simulador de Transformação IA</h3>
          <p className="text-gray-400">Veja seu potencial de transformação em 30, 60 e 90 dias</p>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 blur-sm">
            {["Hoje", "30 Dias", "60 Dias", "90 Dias"].map((label, index) => (
              <div key={index} className="aspect-square bg-slate-700 rounded-lg"></div>
            ))}
          </div>
          
          <div className="absolute inset-0 flex items-center justify-center">
            <Card className="bg-slate-900/95 border-slate-700 p-8 text-center max-w-md">
              <Lock className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
              <h4 className="text-xl font-bold text-white mb-2">Recurso Exclusivo PRO</h4>
              <p className="text-gray-400 mb-6">
                Desbloqueie o simulador de transformação e veja seu potencial completo
              </p>
              <Button className="bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-white">
                <Crown className="w-5 h-5 mr-2" />
                Upgrade para PRO
              </Button>
            </Card>
          </div>
        </div>
      </Card>

      {/* Community Preview */}
      <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/30 p-8">
        <div className="flex items-start gap-6">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center flex-shrink-0">
            <Users className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-white mb-3">Comunidade Exclusiva MACHMAX PRO</h3>
            <p className="text-gray-300 mb-4">
              Conecte-se com outros membros PRO, compartilhe seu progresso, receba feedback e 
              participe de desafios mensais com prêmios exclusivos.
            </p>
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <span>🔥 500+ membros ativos</span>
              <span>💬 Suporte da comunidade 24/7</span>
              <span>🏆 Desafios mensais</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Money Back Guarantee */}
      <Card className="bg-slate-800/50 border-slate-700 p-6 text-center">
        <p className="text-gray-300">
          <span className="font-bold text-white">Garantia de 7 dias:</span> Não ficou satisfeito? 
          Devolvemos 100% do seu dinheiro, sem perguntas.
        </p>
      </Card>
    </div>
  );
}
