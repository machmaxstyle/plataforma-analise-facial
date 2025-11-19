"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Eye, Smile, Square, Ruler, Wind, Lock, Crown } from "lucide-react";

interface AnalysisPanelProps {
  categories: {
    cantalTilt: { value: string; rating: number; description: string };
    eyeShape: { value: string; rating: number; description: string };
    gazeType: { value: string; rating: number; description: string };
    faceShape: { value: string; rating: number; description: string };
    jawline: { value: string; rating: number; description: string };
    nose: { value: string; rating: number; description: string };
  };
  image: string;
  userPlan?: "free" | "starter" | "pro";
  onUpgrade?: () => void;
}

export default function AnalysisPanel({ categories, image, userPlan = "free", onUpgrade }: AnalysisPanelProps) {
  const categoryList = [
    {
      key: "cantalTilt",
      label: "Inclinação Cantal",
      icon: Eye,
      color: "text-cyan-400",
      bgColor: "bg-cyan-500/10"
    },
    {
      key: "eyeShape",
      label: "Formato dos Olhos",
      icon: Eye,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10"
    },
    {
      key: "gazeType",
      label: "Tipo de Olhar",
      icon: Eye,
      color: "text-purple-400",
      bgColor: "bg-purple-500/10"
    },
    {
      key: "faceShape",
      label: "Formato do Rosto",
      icon: Square,
      color: "text-emerald-400",
      bgColor: "bg-emerald-500/10"
    },
    {
      key: "jawline",
      label: "Mandíbula",
      icon: Ruler,
      color: "text-orange-400",
      bgColor: "bg-orange-500/10"
    },
    {
      key: "nose",
      label: "Nariz",
      icon: Wind,
      color: "text-pink-400",
      bgColor: "bg-pink-500/10"
    }
  ];

  const getRatingColor = (rating: number) => {
    if (rating >= 9) return "text-emerald-400";
    if (rating >= 8) return "text-cyan-400";
    if (rating >= 7) return "text-blue-400";
    if (rating >= 6) return "text-yellow-400";
    return "text-orange-400";
  };

  // Free: nenhuma categoria visível
  // Starter: categorias borradas
  // Pro: tudo visível
  const isCategoryVisible = () => {
    if (userPlan === "pro") return true;
    if (userPlan === "starter") return "blurred";
    return false;
  };

  const categoryVisibility = isCategoryVisible();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Análise Detalhada por Categoria</h2>
      </div>

      {/* Upgrade banner for Free users */}
      {userPlan === "free" && (
        <Card className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-cyan-500/30 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-white mb-2">
                Análise Detalhada Bloqueada
              </h3>
              <p className="text-gray-400">
                Upgrade para Starter ou Pro para ver análises detalhadas de cada categoria facial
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Image Preview */}
        <Card className="bg-slate-800/50 border-slate-700 p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Imagem Analisada</h3>
          <div className="relative">
            <img 
              src={image} 
              alt="Facial Analysis" 
              className="w-full h-auto rounded-lg"
            />
            <div className="absolute inset-0 border-2 border-cyan-500/30 rounded-lg pointer-events-none"></div>
          </div>
          <p className="text-sm text-gray-400 mt-4 text-center">
            Análise baseada em antropometria facial e proporções áureas
          </p>
        </Card>

        {/* Categories Grid */}
        <div className="space-y-4 relative">
          {/* Blur overlay for Free users */}
          {userPlan === "free" && (
            <div className="absolute inset-0 backdrop-blur-xl bg-slate-900/70 z-10 rounded-lg flex items-center justify-center">
              <div className="text-center px-6">
                <Lock className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">
                  Análise Completa Bloqueada
                </h3>
                <p className="text-gray-400 mb-6">
                  Faça upgrade para ver todas as 6 categorias de análise facial
                </p>
                <Button 
                  onClick={onUpgrade}
                  className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
                >
                  <Crown className="w-5 h-5 mr-2" />
                  Desbloquear Análise
                </Button>
              </div>
            </div>
          )}

          {/* Blur overlay for Starter users */}
          {userPlan === "starter" && (
            <div className="absolute inset-0 backdrop-blur-sm bg-slate-900/30 z-10 rounded-lg flex items-center justify-center">
              <div className="text-center px-6 bg-slate-900/90 rounded-xl p-8 border border-yellow-500/30">
                <Crown className="w-12 h-12 text-yellow-400 mx-auto mb-3" />
                <h3 className="text-xl font-bold text-white mb-2">
                  Upgrade para Pro
                </h3>
                <p className="text-gray-400 mb-4 text-sm">
                  Veja análises completas sem borrão
                </p>
                <Button 
                  onClick={onUpgrade}
                  size="sm"
                  className="bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-white"
                >
                  <Crown className="w-4 h-4 mr-2" />
                  Ver Plano Pro
                </Button>
              </div>
            </div>
          )}

          <div className={categoryVisibility === "blurred" ? "blur-md" : ""}>
            {categoryList.map((category) => {
              const Icon = category.icon;
              const data = categories[category.key as keyof typeof categories];
              
              return (
                <Card key={category.key} className="bg-slate-800/50 border-slate-700 p-5 hover:bg-slate-800/70 transition-all">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 ${category.bgColor} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <Icon className={`w-6 h-6 ${category.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-white font-semibold">{category.label}</h3>
                        <span className={`text-xl font-bold ${getRatingColor(data.rating)}`}>
                          {data.rating.toFixed(1)}
                        </span>
                      </div>
                      <p className="text-cyan-400 font-medium mb-1">{data.value}</p>
                      <p className="text-sm text-gray-400">{data.description}</p>
                      <div className="mt-3 w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
                        <div 
                          className={`h-full bg-gradient-to-r ${
                            data.rating >= 9 ? "from-emerald-500 to-teal-600" :
                            data.rating >= 8 ? "from-cyan-500 to-blue-600" :
                            data.rating >= 7 ? "from-blue-500 to-indigo-600" :
                            "from-yellow-500 to-orange-600"
                          } transition-all duration-1000`}
                          style={{ width: `${(data.rating / 10) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
