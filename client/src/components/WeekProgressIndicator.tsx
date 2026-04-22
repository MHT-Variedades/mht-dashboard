import { WeekPlan } from "@/data/tasks";
import { CheckCircle2, AlertCircle, Zap } from "lucide-react";

interface WeekProgressIndicatorProps {
  week: WeekPlan;
}

export default function WeekProgressIndicator({ week }: WeekProgressIndicatorProps) {
  // Calcular estatísticas gerais da semana
  const allTasks = week.people.flatMap((p) => p.tasks);
  const completedCount = allTasks.filter((t) => t.status === "completed").length;
  const inProgressCount = allTasks.filter((t) => t.status === "in-progress").length;
  const pendingCount = allTasks.filter((t) => t.status === "pending").length;
  const totalTasks = allTasks.length;
  const progressPercent = Math.round((completedCount / totalTasks) * 100);

  // Tarefas de alta prioridade
  const highPriorityTasks = allTasks.filter((t) => t.priority === "high");
  const highPriorityCompleted = highPriorityTasks.filter(
    (t) => t.status === "completed"
  ).length;

  // Status geral
  const isOnTrack = progressPercent >= 50;
  const isAtRisk = progressPercent < 30 && inProgressCount < totalTasks / 2;

  return (
    <div className="bg-gradient-to-r from-[#2B5D6B] to-[#1F4452] rounded-lg p-6 text-white shadow-lg">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Progresso Geral */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold">Progresso da Semana</h3>
            <span className="text-3xl font-bold">{progressPercent}%</span>
          </div>

          <div className="bg-white/20 rounded-full h-4 mb-4">
            <div
              className="h-4 rounded-full bg-white transition-all"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white/10 rounded p-3 text-center">
              <p className="text-2xl font-bold">{completedCount}</p>
              <p className="text-xs text-white/80">Concluído</p>
            </div>
            <div className="bg-white/10 rounded p-3 text-center">
              <p className="text-2xl font-bold">{inProgressCount}</p>
              <p className="text-xs text-white/80">Em Andamento</p>
            </div>
            <div className="bg-white/10 rounded p-3 text-center">
              <p className="text-2xl font-bold">{pendingCount}</p>
              <p className="text-xs text-white/80">Pendente</p>
            </div>
          </div>
        </div>

        {/* Status e Recomendações */}
        <div>
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-3">
              {isAtRisk ? (
                <>
                  <AlertCircle className="w-5 h-5 text-red-300" />
                  <span className="font-bold">⚠️ ATENÇÃO - Atraso Detectado</span>
                </>
              ) : isOnTrack ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-green-300" />
                  <span className="font-bold">✓ No Caminho Certo</span>
                </>
              ) : (
                <>
                  <Zap className="w-5 h-5 text-yellow-300" />
                  <span className="font-bold">⚡ Acelerando</span>
                </>
              )}
            </div>

            <p className="text-sm text-white/90 mb-4">
              {isAtRisk
                ? "Menos de 30% concluído. Recomenda-se intensificar esforços e revisar prioridades."
                : isOnTrack
                  ? "Mais de 50% concluído. Manter ritmo e garantir qualidade das entregas."
                  : "Entre 30-50% concluído. Bom ritmo, continue focado nas prioridades."}
            </p>

            <div className="bg-white/10 rounded p-3">
              <p className="text-xs font-semibold mb-2">Tarefas de Alta Prioridade:</p>
              <p className="text-sm">
                <span className="font-bold">{highPriorityCompleted}/{highPriorityTasks.length}</span> concluídas
              </p>
              <div className="bg-white/20 rounded-full h-2 mt-2">
                <div
                  className="h-2 rounded-full bg-yellow-300 transition-all"
                  style={{
                    width: `${Math.round((highPriorityCompleted / highPriorityTasks.length) * 100)}%`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Foco da Semana */}
          <div className="bg-white/10 rounded p-3">
            <p className="text-xs font-semibold text-white/80 mb-1">FOCO DA SEMANA:</p>
            <p className="text-sm font-bold">{week.weekFocus}</p>
          </div>
        </div>
      </div>

      {/* Entrega Final */}
      <div className="mt-6 pt-6 border-t border-white/20">
        <p className="text-xs font-semibold text-white/80 mb-2">ENTREGA FINAL CONSOLIDADA:</p>
        <p className="text-sm leading-relaxed">{week.finalDeliverable}</p>
      </div>
    </div>
  );
}
