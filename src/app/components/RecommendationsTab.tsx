"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Scissors, Droplet, Dumbbell, Sparkles, Zap, Shield, ArrowRight, Star, X, CheckCircle, Clock, TrendingUp } from "lucide-react";

interface RecommendationsTabProps {
  scores: {
    overall: number;
    jawPotential: number;
    cheekboneProjection: number;
    skinQuality: number;
    masculinityIndex: number;
  };
}

interface RecommendationItem {
  title: string;
  description: string;
  benefit: string;
  timeframe: string;
  detailedSteps?: string[];
  products?: string[];
  tips?: string[];
}

export default function RecommendationsTab({ scores }: RecommendationsTabProps) {
  const [selectedItem, setSelectedItem] = useState<RecommendationItem | null>(null);

  const recommendations = [
    {
      category: "Cortes de Cabelo Ideais",
      icon: Scissors,
      color: "from-cyan-500 to-cyan-600",
      impact: "Alto",
      priority: 1,
      items: [
        {
          title: "Undercut Moderno",
          description: "Laterais curtas com volume no topo para alongar o rosto",
          benefit: "Realça estrutura facial",
          timeframe: "Imediato",
          detailedSteps: [
            "Peça ao barbeiro laterais com máquina 2 ou 3",
            "Mantenha 8-10cm de comprimento no topo",
            "Use pomada ou clay para texturizar",
            "Penteie para cima e para o lado"
          ],
          products: [
            "Pomada matte finish (efeito natural)",
            "Clay de alta fixação",
            "Spray texturizador"
          ],
          tips: [
            "Funciona melhor com cabelo grosso",
            "Requer manutenção a cada 3-4 semanas",
            "Ideal para rostos ovais e quadrados"
          ]
        },
        {
          title: "Fade com Textura",
          description: "Degradê suave com textura natural no topo",
          benefit: "Masculinidade +15%",
          timeframe: "Imediato",
          detailedSteps: [
            "Solicite fade baixo ou médio",
            "Mantenha textura natural no topo",
            "Use produtos leves para definição",
            "Finalize com as mãos para look natural"
          ],
          products: [
            "Cera leve ou pasta modeladora",
            "Sea salt spray para textura",
            "Shampoo volumizador"
          ],
          tips: [
            "Versátil para diferentes ocasiões",
            "Manutenção a cada 2-3 semanas",
            "Combina com todos os formatos de rosto"
          ]
        }
      ]
    },
    {
      category: "Rotina de Skincare",
      icon: Droplet,
      color: "from-blue-500 to-blue-600",
      impact: "Muito Alto",
      priority: 1,
      items: [
        {
          title: "Limpeza Facial Diária",
          description: "Gel de limpeza suave 2x ao dia",
          benefit: "Qualidade da pele +2.0 pontos",
          timeframe: "2-4 semanas",
          detailedSteps: [
            "Manhã: Lave o rosto com água morna",
            "Aplique gel de limpeza com movimentos circulares",
            "Enxágue completamente com água fria",
            "Seque com toalha limpa sem esfregar",
            "Noite: Repita o processo antes de dormir"
          ],
          products: [
            "CeraVe Gel de Limpeza Facial",
            "Neutrogena Deep Clean",
            "La Roche-Posay Effaclar"
          ],
          tips: [
            "Água muito quente resseca a pele",
            "Não esfregue com força",
            "Use produtos sem fragrância",
            "Consistência é mais importante que produtos caros"
          ]
        },
        {
          title: "Hidratação com FPS",
          description: "Hidratante facial com proteção solar SPF 30+",
          benefit: "Prevenção de envelhecimento",
          timeframe: "Contínuo",
          detailedSteps: [
            "Aplique após a limpeza matinal",
            "Use quantidade equivalente a uma moeda",
            "Espalhe uniformemente no rosto e pescoço",
            "Aguarde 2-3 minutos antes de sair",
            "Reaplique a cada 2-3 horas se exposto ao sol"
          ],
          products: [
            "Neutrogena Sun Fresh FPS 50",
            "CeraVe AM Facial Moisturizing Lotion",
            "La Roche-Posay Anthelios"
          ],
          tips: [
            "FPS é essencial mesmo em dias nublados",
            "Previne 90% dos sinais de envelhecimento",
            "Escolha fórmula oil-free se tiver pele oleosa"
          ]
        },
        {
          title: "Esfoliação Semanal",
          description: "Esfoliante facial 2x por semana",
          benefit: "Textura da pele melhorada",
          timeframe: "1-2 semanas",
          detailedSteps: [
            "Use após a limpeza facial",
            "Aplique em movimentos circulares suaves",
            "Foque em áreas com pele morta (testa, nariz)",
            "Enxágue completamente",
            "Hidrate imediatamente após"
          ],
          products: [
            "Esfoliante com ácido salicílico",
            "Scrub facial com microesferas",
            "Esfoliante enzimático (mais suave)"
          ],
          tips: [
            "Não esfolie mais de 2x por semana",
            "Evite se tiver acne inflamada",
            "Use movimentos suaves, sem pressão"
          ]
        }
      ]
    },
    {
      category: "Exercícios Faciais",
      icon: Dumbbell,
      color: "from-slate-500 to-slate-600",
      impact: "Médio",
      priority: 2,
      items: [
        {
          title: "Mewing (Postura Lingual)",
          description: "Língua no céu da boca, mandíbula relaxada",
          benefit: "Definição mandibular +0.5 pontos",
          timeframe: "3-6 meses",
          detailedSteps: [
            "Posicione a língua inteira no céu da boca",
            "Mantenha os dentes levemente separados",
            "Respire pelo nariz, não pela boca",
            "Pratique durante o dia todo",
            "Seja consistente por pelo menos 3 meses"
          ],
          products: [
            "Não requer produtos",
            "Opcional: fita para boca durante sono"
          ],
          tips: [
            "Resultados aparecem após meses de prática",
            "Melhora postura e respiração",
            "Mais efetivo em pessoas jovens (<25 anos)",
            "Combine com boa postura corporal"
          ]
        },
        {
          title: "Jaw Clenching",
          description: "Exercícios de contração mandibular controlada",
          benefit: "Fortalecimento muscular",
          timeframe: "2-3 meses",
          detailedSteps: [
            "Morda um objeto resistente (goma de mascar dura)",
            "Contraia por 5 segundos, relaxe por 5",
            "Repita 10-15 vezes",
            "Faça 3x por semana",
            "Não exagere para evitar dor na ATM"
          ],
          products: [
            "Jawzrsize ou similar",
            "Goma de mascar sem açúcar",
            "Mordedor de silicone"
          ],
          tips: [
            "Não force demais - pode causar problemas na ATM",
            "Alterne os lados",
            "Pare se sentir dor",
            "Combine com massagem facial"
          ]
        },
        {
          title: "Massagem Facial",
          description: "Massagem ascendente para drenagem linfática",
          benefit: "Redução de inchaço",
          timeframe: "Imediato",
          detailedSteps: [
            "Aplique óleo ou sérum facial",
            "Use movimentos ascendentes do pescoço ao rosto",
            "Massageie em círculos nas bochechas",
            "Pressione suavemente pontos de drenagem",
            "Faça por 5-10 minutos diariamente"
          ],
          products: [
            "Gua sha de jade ou quartzo",
            "Roller facial",
            "Óleo facial ou sérum"
          ],
          tips: [
            "Melhor pela manhã para reduzir inchaço",
            "Use sempre movimentos ascendentes",
            "Mantenha ferramentas limpas",
            "Guarde gua sha na geladeira para efeito refrescante"
          ]
        }
      ]
    },
    {
      category: "Grooming e Barba",
      icon: Sparkles,
      color: "from-cyan-500 to-cyan-600",
      impact: "Alto",
      priority: 1,
      items: [
        {
          title: "Barba Estruturada",
          description: "Manter barba alinhada com formato do rosto",
          benefit: "Definição de mandíbula",
          timeframe: "Imediato",
          detailedSteps: [
            "Defina linha do pescoço (2 dedos acima do pomo de adão)",
            "Apare as laterais para criar linha limpa",
            "Mantenha comprimento uniforme",
            "Use bálsamo para modelar",
            "Apare a cada 3-5 dias"
          ],
          products: [
            "Aparador de barba elétrico",
            "Óleo de barba",
            "Bálsamo modelador",
            "Pente de barba"
          ],
          tips: [
            "Barba mais curta nas laterais alonga o rosto",
            "Deixe crescer no queixo para definir mandíbula",
            "Hidrate a barba diariamente",
            "Visite barbeiro profissional mensalmente"
          ]
        },
        {
          title: "Sobrancelhas Definidas",
          description: "Aparar e alinhar sobrancelhas naturalmente",
          benefit: "Olhar mais intenso",
          timeframe: "Imediato",
          detailedSteps: [
            "Escove sobrancelhas para cima",
            "Apare pelos muito longos com tesoura",
            "Remova pelos entre as sobrancelhas",
            "Mantenha formato natural e masculino",
            "Não tire demais - apenas limpe"
          ],
          products: [
            "Pinça de precisão",
            "Tesoura para sobrancelhas",
            "Gel fixador transparente"
          ],
          tips: [
            "Menos é mais - não exagere",
            "Mantenha sobrancelhas mais grossas",
            "Siga o formato natural",
            "Faça com boa iluminação"
          ]
        }
      ]
    },
    {
      category: "Prevenção Capilar",
      icon: Shield,
      color: "from-slate-500 to-slate-600",
      impact: "Médio",
      priority: 2,
      items: [
        {
          title: "Minoxidil 5%",
          description: "Aplicação tópica para densidade capilar",
          benefit: "Prevenção de queda",
          timeframe: "3-6 meses",
          detailedSteps: [
            "Aplique 1ml no couro cabeludo seco",
            "Massageie suavemente",
            "Use 2x ao dia (manhã e noite)",
            "Não lave por 4 horas após aplicação",
            "Seja consistente - resultados levam meses"
          ],
          products: [
            "Minoxidil 5% (Rogaine, Kirkland)",
            "Aplicador com conta-gotas",
            "Shampoo anticaspa complementar"
          ],
          tips: [
            "Pode causar queda inicial (normal)",
            "Resultados aparecem após 3-4 meses",
            "Uso contínuo é necessário",
            "Consulte dermatologista antes de iniciar"
          ]
        },
        {
          title: "Suplementação",
          description: "Biotina, vitamina D e zinco",
          benefit: "Saúde capilar",
          timeframe: "2-3 meses",
          detailedSteps: [
            "Biotina: 5000mcg diariamente",
            "Vitamina D3: 2000-4000 UI diariamente",
            "Zinco: 15-30mg diariamente",
            "Tome com alimentos",
            "Mantenha por pelo menos 3 meses"
          ],
          products: [
            "Complexo vitamínico para cabelo",
            "Biotina 5000mcg",
            "Vitamina D3 + K2",
            "Zinco quelado"
          ],
          tips: [
            "Suplementos funcionam melhor com dieta balanceada",
            "Não substitui tratamento médico",
            "Consulte médico antes de iniciar",
            "Resultados são graduais"
          ]
        }
      ]
    }
  ];

  const getImpactColor = (impact: string) => {
    if (impact === "Muito Alto") return "bg-cyan-500/20 text-cyan-400 border-cyan-500/50";
    if (impact === "Alto") return "bg-blue-500/20 text-blue-400 border-blue-500/50";
    return "bg-[#2F2F2F] text-gray-300 border-gray-600/50";
  };

  const handleViewDetails = (item: RecommendationItem) => {
    setSelectedItem(item);
  };

  const closeModal = () => {
    setSelectedItem(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Recomendações Personalizadas</h2>
          <p className="text-gray-400">Ações práticas priorizadas por impacto no seu score</p>
        </div>
        <Button className="bg-cyan-600 hover:bg-cyan-700 text-white">
          <Zap className="w-4 h-4 mr-2" />
          Ver Plano Completo
        </Button>
      </div>

      {/* Priority Recommendations */}
      <Card className="bg-[#2F2F2F] border-gray-700 p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl flex items-center justify-center flex-shrink-0">
            <Star className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-white mb-2">Prioridade Máxima</h3>
            <p className="text-gray-300 mb-4">
              Baseado no seu score atual de <span className="text-cyan-400 font-bold">{scores.overall.toFixed(1)}</span>, 
              estas ações terão o maior impacto na sua evolução estética.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-sm font-medium">
                Skincare Diário
              </span>
              <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-sm font-medium">
                Corte de Cabelo
              </span>
              <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-sm font-medium">
                Grooming
              </span>
            </div>
          </div>
        </div>
      </Card>

      {/* Recommendations List */}
      <div className="space-y-6">
        {recommendations.map((rec) => {
          const Icon = rec.icon;
          return (
            <Card key={rec.category} className="bg-[#2F2F2F] border-gray-700 p-6">
              <div className="flex items-start gap-4 mb-6">
                <div className={`w-14 h-14 bg-gradient-to-br ${rec.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold text-white">{rec.category}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getImpactColor(rec.impact)}`}>
                      Impacto {rec.impact}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {rec.items.map((item, index) => (
                  <div key={index} className="bg-[#111111] rounded-lg p-4 hover:bg-[#1A1A1A] transition-all">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-white font-semibold">{item.title}</h4>
                      <span className="text-xs text-gray-400 bg-[#2F2F2F] px-2 py-1 rounded">
                        {item.timeframe}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm mb-3">{item.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-cyan-400 font-medium">
                        ✓ {item.benefit}
                      </span>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleViewDetails(item)}
                        className="text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10"
                      >
                        Ver Detalhes
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Action Plan CTA */}
      <Card className="bg-[#2F2F2F] border-gray-700 p-8 text-center">
        <h3 className="text-2xl font-bold text-white mb-3">Pronto para Começar?</h3>
        <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
          Crie um plano de ação detalhado com cronograma de 30, 60 e 90 dias personalizado para seus objetivos
        </p>
        <Button className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-6 text-lg">
          <Zap className="w-5 h-5 mr-2" />
          Criar Plano de Ação Personalizado
        </Button>
      </Card>

      {/* Modal de Detalhes */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={closeModal}>
          <div className="bg-[#2F2F2F] border border-gray-700 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="sticky top-0 bg-[#2F2F2F] border-b border-gray-700 p-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">{selectedItem.title}</h2>
                <p className="text-gray-400">{selectedItem.description}</p>
              </div>
              <button 
                onClick={closeModal}
                className="w-10 h-10 rounded-full bg-[#111111] hover:bg-[#1A1A1A] flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Benefício e Timeframe */}
              <div className="grid grid-cols-2 gap-4">
                <Card className="bg-[#111111] border-gray-700 p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <TrendingUp className="w-5 h-5 text-cyan-400" />
                    <span className="text-sm text-gray-400">Benefício</span>
                  </div>
                  <p className="text-white font-semibold">{selectedItem.benefit}</p>
                </Card>
                <Card className="bg-[#111111] border-gray-700 p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Clock className="w-5 h-5 text-blue-400" />
                    <span className="text-sm text-gray-400">Tempo para Resultados</span>
                  </div>
                  <p className="text-white font-semibold">{selectedItem.timeframe}</p>
                </Card>
              </div>

              {/* Passo a Passo */}
              {selectedItem.detailedSteps && (
                <div>
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-cyan-400" />
                    Passo a Passo
                  </h3>
                  <div className="space-y-3">
                    {selectedItem.detailedSteps.map((step, index) => (
                      <div key={index} className="flex items-start gap-3 bg-[#111111] rounded-lg p-4">
                        <div className="w-8 h-8 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center flex-shrink-0 font-bold">
                          {index + 1}
                        </div>
                        <p className="text-gray-300 pt-1">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Produtos Recomendados */}
              {selectedItem.products && selectedItem.products.length > 0 && (
                <div>
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-blue-400" />
                    Produtos Recomendados
                  </h3>
                  <div className="grid grid-cols-1 gap-3">
                    {selectedItem.products.map((product, index) => (
                      <div key={index} className="bg-[#111111] rounded-lg p-4 flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
                        <p className="text-gray-300">{product}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Dicas Importantes */}
              {selectedItem.tips && selectedItem.tips.length > 0 && (
                <div>
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-cyan-400" />
                    Dicas Importantes
                  </h3>
                  <div className="space-y-2">
                    {selectedItem.tips.map((tip, index) => (
                      <div key={index} className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-3 flex items-start gap-3">
                        <span className="text-cyan-400 text-lg">💡</span>
                        <p className="text-gray-300 text-sm">{tip}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="sticky bottom-0 bg-[#2F2F2F] border-t border-gray-700 p-6">
              <Button 
                onClick={closeModal}
                className="w-full bg-cyan-600 hover:bg-cyan-700 text-white"
              >
                Entendi, Vamos Começar!
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
