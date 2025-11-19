"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, Award, Zap, Heart, Ruler, Lock, Crown } from "lucide-react";

interface ScoreDisplayProps {
  scores: {
    overall: number;
    jawPotential: number;
    cheekboneProjection: number;
    skinQuality: number;
    masculinityIndex: number;
  };
  userPlan?: "free" | "starter" | "pro";
  onUpgrade?: () => void;
}

export default function ScoreDisplay({ scores, userPlan = "free", onUpgrade }: ScoreDisplayProps) {
  const scoreMetrics = [
    {
      key: "overall",
      label: "Atração Geral",
      value: scores.overall,
      icon: Award,
      color: "from-cyan-500 to-blue-600",
      description: "Avaliação estética global",
      availableIn: ["free", "starter", "pro"]
    },
    {
      key: "jawPotential",
      label: "Potencial de Mandíbula",
      value: scores.jawPotential,
      icon: Zap,
      color: "from-purple-500 to-pink-600",
      description: "Definição e projeção",
      availableIn: ["starter", "pro"]
    },
    {
      key: "cheekboneProjection",
      label: "Projeção das Maçãs",
      value: scores.cheekboneProjection,
      icon: TrendingUp,
      color: "from-emerald-500 to-teal-600",
      description: "Estrutura facial",
      availableIn: ["starter", "pro"]
    },
    {
      key: "skinQuality",
      label: "Qualidade da Pele",
      value: scores.skinQuality,
      icon: Heart,
      color: "from-orange-500 to-red-600",
      description: "Textura e saúde",
      availableIn: ["starter", "pro"]
    },
    {
      key: "masculinityIndex",
      label: "Índice de Masculinidade",
      value: scores.masculinityIndex,
      icon: Ruler,
      color: "from-indigo-500 to-purple-600",
      description: "Características masculinas",
      availableIn: ["starter", "pro"]
    }
  ];

  const getScoreColor = (score: number) => {
    if (score >= 9) return "text-emerald-400";
    if (score >= 8) return "text-cyan-400";
    if (score >= 7) return "text-blue-400";
    if (score >= 6) return "text-yellow-400";
    return "text-orange-400";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 9) return "Excepcional";
    if (score >= 8) return "Excelente";
    if (score >= 7) return "Muito Bom";
    if (score >= 6) return "Bom";
    return "Regular";
  };

  const isMetricAvailable = (availableIn: string[]) => {
    return availableIn.includes(userPlan);
  };

  return (
    <div className="space-y-6">
      {/* Overall Score Card - Always visible */}
      <Card className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-slate-700 p-8 backdrop-blur-sm">
        <div className="text-center">
          <p className="text-gray-400 text-sm uppercase tracking-wider mb-2">Score MACHMAX</p>
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="relative">
              <div className="w-32 h-32 rounded-full border-8 border-slate-700 flex items-center justify-center">
                <div className="text-center">
                  <p className={`text-5xl font-bold ${getScoreColor(scores.overall)}`}>
                    {scores.overall.toFixed(1)}
                  </p>
                  <p className="text-xs text-gray-500">de 10</p>
                </div>
              </div>
              <div 
                className="absolute inset-0 rounded-full border-8 border-transparent"
                style={{
                  borderTopColor: "rgb(34, 211, 238)",
                  borderRightColor: "rgb(34, 211, 238)",
                  transform: `rotate(${(scores.overall / 10) * 360}deg)`,
                  transition: "transform 1s ease-out"
                }}
              ></div>
            </div>
          </div>
          <p className={`text-2xl font-bold ${getScoreColor(scores.overall)} mb-2`}>
            {getScoreLabel(scores.overall)}
          </p>
          <p className="text-gray-400">
            Você está no top {Math.round((10 - scores.overall) * 10)}% da população
          </p>
        </div>
      </Card>

      {/* Individual Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {scoreMetrics.slice(1).map((metric) => {
          const Icon = metric.icon;
          const isAvailable = isMetricAvailable(metric.availableIn);
          
          return (
            <Card 
              key={metric.key} 
              className={`bg-slate-800/50 border-slate-700 p-6 relative overflow-hidden ${
                isAvailable ? "hover:bg-slate-800/70" : ""
              } transition-all`}
            >
              {/* Blur overlay for locked metrics */}
              {!isAvailable && (
                <div className="absolute inset-0 backdrop-blur-md bg-slate-900/60 z-10 flex items-center justify-center">
                  <div className="text-center px-4">
                    <Lock className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                    <p className="text-sm font-medium text-white mb-1">
                      {userPlan === "free" ? "Plano Starter ou Pro" : "Plano Pro"}
                    </p>
                    <Button 
                      onClick={onUpgrade}
                      size="sm"
                      className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white text-xs"
                    >
                      <Crown className="w-3 h-3 mr-1" />
                      Upgrade
                    </Button>
                  </div>
                </div>
              )}

              <div className={isAvailable ? "" : "blur-sm"}>
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${metric.color} rounded-xl flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-right">
                    <p className={`text-3xl font-bold ${getScoreColor(metric.value)}`}>
                      {metric.value.toFixed(1)}
                    </p>
                    <p className="text-xs text-gray-500">de 10</p>
                  </div>
                </div>
                <h3 className="text-white font-semibold mb-1">{metric.label}</h3>
                <p className="text-sm text-gray-400 mb-3">{metric.description}</p>
                <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div 
                    className={`h-full bg-gradient-to-r ${metric.color} transition-all duration-1000`}
                    style={{ width: `${(metric.value / 10) * 100}%` }}
                  ></div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Upgrade CTA for Free users */}
      {userPlan === "free" && (
        <Card className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-cyan-500/30 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-white mb-2">
                Desbloqueie Todas as Métricas
              </h3>
              <p className="text-gray-400">
                Upgrade para Starter ou Pro e veja análises completas do seu potencial estético
              </p>
            </div>
            <Button 
              onClick={onUpgrade}
              className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
            >
              <Crown className="w-5 h-5 mr-2" />
              Ver Planos
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}
