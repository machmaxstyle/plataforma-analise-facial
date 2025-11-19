"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, TrendingUp, Camera, Download } from "lucide-react";

export default function EvolutionHistory() {
  const timeline = [
    {
      date: "Hoje",
      score: 8.75,
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23334155' width='200' height='200'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%2394a3b8' font-size='14' font-family='system-ui'%3EHoje%3C/text%3E%3C/svg%3E",
      changes: "Análise inicial"
    },
    {
      date: "30 dias",
      score: 0,
      image: null,
      changes: "Próxima análise agendada",
      upcoming: true
    },
    {
      date: "60 dias",
      score: 0,
      image: null,
      changes: "Análise futura",
      upcoming: true
    },
    {
      date: "90 dias",
      score: 0,
      image: null,
      changes: "Análise futura",
      upcoming: true
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Histórico de Evolução</h2>
          <p className="text-gray-400">Acompanhe seu progresso ao longo do tempo</p>
        </div>
        <Button variant="outline" className="border-slate-600 text-white hover:bg-slate-700">
          <Download className="w-4 h-4 mr-2" />
          Exportar Relatório
        </Button>
      </div>

      {/* Progress Chart */}
      <Card className="bg-slate-800/50 border-slate-700 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Evolução do Score MACHMAX</h3>
        <div className="h-64 flex items-end justify-around gap-4">
          {timeline.map((point, index) => (
            <div key={index} className="flex-1 flex flex-col items-center">
              <div className="w-full bg-slate-700 rounded-t-lg relative" style={{ height: "200px" }}>
                {!point.upcoming && (
                  <div 
                    className="absolute bottom-0 w-full bg-gradient-to-t from-cyan-500 to-blue-600 rounded-t-lg transition-all duration-1000"
                    style={{ height: `${(point.score / 10) * 100}%` }}
                  >
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-slate-900 px-3 py-1 rounded-full">
                      <span className="text-cyan-400 font-bold">{point.score.toFixed(1)}</span>
                    </div>
                  </div>
                )}
                {point.upcoming && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Calendar className="w-8 h-8 text-slate-600" />
                  </div>
                )}
              </div>
              <p className="text-sm text-gray-400 mt-2">{point.date}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Timeline */}
      <div className="space-y-4">
        {timeline.map((point, index) => (
          <Card key={index} className={`border-slate-700 p-6 ${
            point.upcoming 
              ? "bg-slate-800/30 border-dashed" 
              : "bg-slate-800/50"
          }`}>
            <div className="flex items-start gap-6">
              {/* Image */}
              <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-slate-700">
                {point.image ? (
                  <img src={point.image} alt={point.date} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Camera className="w-8 h-8 text-slate-600" />
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-white">{point.date}</h3>
                  {!point.upcoming && (
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-cyan-400">{point.score.toFixed(1)}</span>
                      <span className="text-sm text-gray-500">/ 10</span>
                    </div>
                  )}
                </div>
                <p className="text-gray-400 mb-3">{point.changes}</p>
                
                {!point.upcoming && (
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="border-slate-600 text-white hover:bg-slate-700"
                    >
                      Ver Análise Completa
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10"
                    >
                      Comparar com Hoje
                    </Button>
                  </div>
                )}

                {point.upcoming && (
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="border-slate-600 text-gray-400 hover:bg-slate-700"
                  >
                    <Calendar className="w-4 h-4 mr-2" />
                    Agendar Análise
                  </Button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-slate-800/50 border-slate-700 p-6">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
            <span className="text-gray-400 text-sm">Progresso Total</span>
          </div>
          <p className="text-3xl font-bold text-white">+0.0</p>
          <p className="text-sm text-gray-500 mt-1">Desde o início</p>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700 p-6">
          <div className="flex items-center gap-3 mb-2">
            <Calendar className="w-5 h-5 text-cyan-400" />
            <span className="text-gray-400 text-sm">Dias de Jornada</span>
          </div>
          <p className="text-3xl font-bold text-white">1</p>
          <p className="text-sm text-gray-500 mt-1">Continue assim!</p>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700 p-6">
          <div className="flex items-center gap-3 mb-2">
            <Camera className="w-5 h-5 text-purple-400" />
            <span className="text-gray-400 text-sm">Análises Realizadas</span>
          </div>
          <p className="text-3xl font-bold text-white">1</p>
          <p className="text-sm text-gray-500 mt-1">de ilimitadas</p>
        </Card>
      </div>
    </div>
  );
}
