"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Camera, Upload, Scan, CheckCircle2, AlertCircle, Sparkles } from "lucide-react";

interface CaptureModuleProps {
  onComplete: (imageData: string) => void;
}

export default function CaptureModule({ onComplete }: CaptureModuleProps) {
  const [captureMode, setCaptureMode] = useState<"upload" | "scan" | null>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isValidating, setIsValidating] = useState(false);
  const [validationResult, setValidationResult] = useState<"success" | "error" | null>(null);
  const [scanStep, setScanStep] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCaptureMode("upload");
      const reader = new FileReader();
      reader.onload = (event) => {
        const imageData = event.target?.result as string;
        setUploadedImage(imageData);
        validateImage(imageData);
      };
      reader.readAsDataURL(file);
    }
  };

  const validateImage = (imageData: string) => {
    setIsValidating(true);
    // Simular validação automática
    setTimeout(() => {
      setIsValidating(false);
      setValidationResult("success");
    }, 2000);
  };

  const handleScanComplete = () => {
    // Simular captura de múltiplos ângulos
    const demoImage = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%23334155' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%2394a3b8' font-size='20' font-family='system-ui'%3EImagem Capturada%3C/text%3E%3C/svg%3E";
    onComplete(demoImage);
  };

  const startScan = () => {
    setCaptureMode("scan");
    // Simular processo de scan em múltiplos ângulos
    const steps = ["Frente", "Perfil Esquerdo", "Perfil Direito", "Ângulo Superior"];
    let currentStep = 0;
    
    const interval = setInterval(() => {
      currentStep++;
      setScanStep(currentStep);
      
      if (currentStep >= steps.length) {
        clearInterval(interval);
        setTimeout(handleScanComplete, 1000);
      }
    }, 2000);
  };

  if (!captureMode) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4">
        <div className="w-full max-w-4xl">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 mb-4">
              <Sparkles className="w-10 h-10 text-cyan-400" />
              <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                MACHMAX
              </h1>
            </div>
            <h2 className="text-3xl font-bold text-white mb-3">Captura Facial</h2>
            <p className="text-xl text-gray-400">Escolha o método de captura</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-slate-800/50 border-slate-700 p-8 hover:bg-slate-800/70 transition-all cursor-pointer group"
                  onClick={() => fileInputRef.current?.click()}>
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Upload className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Upload de Selfie</h3>
                <p className="text-gray-400 mb-4">
                  Envie uma foto frontal do seu rosto com boa iluminação
                </p>
                <ul className="text-sm text-gray-500 space-y-2 text-left">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    Validação automática de qualidade
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    Rápido e simples
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    Análise instantânea
                  </li>
                </ul>
              </div>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 p-8 hover:bg-slate-800/70 transition-all cursor-pointer group"
                  onClick={startScan}>
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Scan className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Scan Facial Dinâmico</h3>
                <p className="text-gray-400 mb-4">
                  Captura em múltiplos ângulos para análise completa
                </p>
                <ul className="text-sm text-gray-500 space-y-2 text-left">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-purple-400" />
                    Análise 3D completa
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-purple-400" />
                    Múltiplos ângulos
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-purple-400" />
                    Precisão máxima
                  </li>
                </ul>
              </div>
            </Card>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />
        </div>
      </div>
    );
  }

  if (captureMode === "upload" && uploadedImage) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl bg-slate-800/50 border-slate-700 p-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-white mb-2">Validando Imagem</h2>
            <p className="text-gray-400">Verificando qualidade e posicionamento</p>
          </div>

          <div className="relative mb-6">
            <img src={uploadedImage} alt="Uploaded" className="w-full h-96 object-cover rounded-lg" />
            {isValidating && (
              <div className="absolute inset-0 bg-black/50 backdrop-blur-sm rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                  <p className="text-white font-medium">Analisando...</p>
                </div>
              </div>
            )}
          </div>

          {validationResult === "success" && (
            <div className="bg-emerald-500/10 border border-emerald-500/50 rounded-lg p-4 mb-6">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                <div>
                  <p className="text-emerald-400 font-medium">Imagem validada com sucesso!</p>
                  <p className="text-sm text-gray-400">Qualidade excelente para análise</p>
                </div>
              </div>
            </div>
          )}

          {validationResult === "error" && (
            <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-4 mb-6">
              <div className="flex items-center gap-3">
                <AlertCircle className="w-6 h-6 text-red-400" />
                <div>
                  <p className="text-red-400 font-medium">Imagem não atende aos requisitos</p>
                  <p className="text-sm text-gray-400">Tente novamente com melhor iluminação</p>
                </div>
              </div>
            </div>
          )}

          <div className="flex gap-4">
            <Button
              variant="outline"
              onClick={() => {
                setUploadedImage(null);
                setCaptureMode(null);
                setValidationResult(null);
              }}
              className="flex-1 border-slate-600 text-white hover:bg-slate-700"
            >
              Tentar Novamente
            </Button>
            <Button
              onClick={() => onComplete(uploadedImage)}
              disabled={validationResult !== "success"}
              className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
            >
              Continuar Análise
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  if (captureMode === "scan") {
    const scanSteps = ["Frente", "Perfil Esquerdo", "Perfil Direito", "Ângulo Superior"];
    const progress = (scanStep / scanSteps.length) * 100;

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl bg-slate-800/50 border-slate-700 p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">Scan Facial em Progresso</h2>
            <p className="text-gray-400">Siga as instruções na tela</p>
          </div>

          <div className="relative mb-8">
            <div className="w-full h-96 bg-slate-900/50 rounded-lg flex items-center justify-center border-2 border-dashed border-purple-500/50">
              <div className="text-center">
                <Scan className="w-24 h-24 text-purple-400 mx-auto mb-4 animate-pulse" />
                <p className="text-2xl font-bold text-white mb-2">
                  {scanStep < scanSteps.length ? scanSteps[scanStep] : "Processando..."}
                </p>
                <p className="text-gray-400">
                  {scanStep < scanSteps.length ? "Posicione seu rosto" : "Finalizando captura"}
                </p>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <div className="flex justify-between text-sm text-gray-400 mb-2">
              <span>Progresso</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-purple-500 to-pink-600 transition-all duration-500"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {scanSteps.map((step, index) => (
              <div
                key={step}
                className={`p-3 rounded-lg text-center text-sm ${
                  index < scanStep
                    ? "bg-purple-500/20 text-purple-400 border border-purple-500/50"
                    : index === scanStep
                    ? "bg-purple-500/30 text-purple-300 border-2 border-purple-500 animate-pulse"
                    : "bg-slate-700/30 text-gray-500 border border-slate-600"
                }`}
              >
                {step}
              </div>
            ))}
          </div>
        </Card>
      </div>
    );
  }

  return null;
}
