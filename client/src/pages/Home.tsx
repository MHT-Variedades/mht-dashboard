import { useEffect, useState } from "react";
import { weeklyPlans, Task } from "@/data/tasks";
import PhaseCard from "@/components/PhaseCard";
import PersonColumn from "@/components/PersonColumn";
import WeekProgressIndicator from "@/components/WeekProgressIndicator";
import { Download, RotateCcw, Eye, EyeOff } from "lucide-react";
import { supabase } from "../supabase";

const PHASE_IMAGES = {
  VALIDAÇÃO: [
    "https://d2xsxph8kpxj0f.cloudfront.net/310419663030790745/LzK854ij7RLfbkQ4zvGAuQ/mht-phase-validation-JdzyiPSL3rczBEixG5UibP.webp",
    "https://d2xsxph8kpxj0f.cloudfront.net/310419663030790745/LzK854ij7RLfbkQ4zvGAuQ/mht-phase-validation-bRnbr7i78ANYGyhuGcKxYf.png",
  ],
  POSICIONAMENTO: [
    "https://d2xsxph8kpxj0f.cloudfront.net/310419663030790745/LzK854ij7RLfbkQ4zvGAuQ/mht-phase-positioning-4PnqJkuBB3WcRstciJcKE6.webp",
    "https://d2xsxph8kpxj0f.cloudfront.net/310419663030790745/LzK854ij7RLfbkQ4zvGAuQ/mht-phase-positioning-kRWeeVVVtoKBoS49vmagSV.png",
  ],
  TESTE: [
    "https://d2xsxph8kpxj0f.cloudfront.net/310419663030790745/LzK854ij7RLfbkQ4zvGAuQ/mht-phase-teste-SEpdg3wnMtoHXx3aHcngGw.webp",
    "https://d2xsxph8kpxj0f.cloudfront.net/310419663030790745/LzK854ij7RLfbkQ4zvGAuQ/mht-phase-teste-QT8esEpoUXboEMsKY2hB2W.png",
  ],
};

type BancoTarefa = {
  id: string;
  criado_em?: string;
  "Título": string;
  "Descrição": string;
  "Resultado": string;
  "Status": string;
  "Prioridade": string;
  "Nome": string;
  week?: number | null;
  phase?: string | null;
};

const statusMap: Record<string, Task["status"]> = {
  Pendente: "pending",
  "Em Andamento": "in-progress",
  Concluído: "completed",
  pending: "pending",
  "in-progress": "in-progress",
  completed: "completed",
};

const priorityMap: Record<string, Task["priority"]> = {
  Alta: "high",
  Média: "medium",
  Baixa: "low",
  high: "high",
  medium: "medium",
  low: "low",
};

const reverseStatusMap: Record<Task["status"], string> = {
  pending: "Pendente",
  "in-progress": "Em Andamento",
  completed: "Concluído",
};

function mapBancoParaPainel(rows: BancoTarefa[]) {
  return weeklyPlans.map((weekPlan) => ({
    ...weekPlan,
    people: weekPlan.people.map((person) => ({
      ...person,
      tasks: rows
        .filter((row) => {
          const rowWeek = Number(row.week ?? 1);
          return rowWeek === weekPlan.week && row["Nome"] === person.name;
        })
        .map((row) => ({
          id: row.id,
          title: row["Título"],
          description: row["Descrição"] ?? "",
          result: row["Resultado"] ?? "",
          status: statusMap[row["Status"]] ?? "pending",
          priority: priorityMap[row["Prioridade"]] ?? "medium",
          owner: row["Nome"],
        })),
    })),
  }));
}

export default function Home() {
  const [selectedWeek, setSelectedWeek] = useState(0);
  const [tasks, setTasks] = useState(weeklyPlans);
  const [showCompletedTasks, setShowCompletedTasks] = useState(true);
  const [loading, setLoading] = useState(true);

  async function carregarTarefasDoBanco() {
    setLoading(true);

    const { data, error } = await supabase.from("Tarefas").select("*");

    console.log("DATA:", data);
    console.log("ERROR:", error);

    if (error) {
      console.error("Erro ao carregar tarefas:", error);
    } else {
      const rows = (data as BancoTarefa[]) || [];
      setTasks(mapBancoParaPainel(rows));
    }

    setLoading(false);
  }

  useEffect(() => {
    carregarTarefasDoBanco();
  }, []);

  const currentWeek = tasks[selectedWeek];

  const handleStatusChange = async (
    taskId: string,
    newStatus: Task["status"]
  ) => {
    const statusBanco = reverseStatusMap[newStatus];
    const previousTasks = tasks;

    const optimisticTasks = tasks.map((week) => ({
      ...week,
      people: week.people.map((person) => ({
        ...person,
        tasks: person.tasks.map((task) =>
          task.id === taskId ? { ...task, status: newStatus } : task
        ),
      })),
    }));

    setTasks(optimisticTasks);

    const { error } = await supabase
      .from("Tarefas")
      .update({ Status: statusBanco })
      .eq("id", taskId);

    if (error) {
      console.error("Erro ao atualizar status:", error);
      setTasks(previousTasks);
    } else {
      console.log("Status atualizado com sucesso:", taskId, statusBanco);
    }
  };

  const handleReset = async () => {
    if (
      !window.confirm(
        "Tem certeza que deseja resetar todas as tarefas? Esta ação não pode ser desfeita."
      )
    ) {
      return;
    }

    const updates: Promise<any>[] = [];

    for (const week of tasks) {
      for (const person of week.people) {
        for (const task of person.tasks) {
          updates.push(
            supabase
              .from("Tarefas")
              .update({ Status: "Pendente" })
              .eq("id", task.id)
          );
        }
      }
    }

    const results = await Promise.all(updates);

    if (results.some((result) => result.error)) {
      console.error("Erro ao resetar uma ou mais tarefas:", results);
      return;
    }

    console.log("Reset concluído com sucesso");

    await carregarTarefasDoBanco();
  };

  const handleDownload = () => {
    const dataStr = JSON.stringify(tasks, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `mht-plano-execucao-${new Date()
      .toISOString()
      .split("T")[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const displayedWeek = {
    ...currentWeek,
    people: currentWeek.people.map((person) => ({
      ...person,
      tasks: showCompletedTasks
        ? person.tasks
        : person.tasks.filter((t) => t.status !== "completed"),
    })),
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div
        className="relative h-96 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://d2xsxph8kpxj0f.cloudfront.net/310419663030790745/LzK854ij7RLfbkQ4zvGAuQ/mht-hero-dashboard-kbgCxBYXybKYAi2mQpH8pz.webp')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/60" />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center">
          <h1 className="text-5xl font-bold text-white mb-4">MHT</h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Painel de Execução Semanal
          </p>
          <p className="text-sm text-white/80 mt-2">
            Sistema operacional para validação, posicionamento e teste
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {loading && (
          <div className="mb-6 rounded-lg bg-white p-4 shadow text-sm text-gray-600">
            Carregando tarefas do Supabase...
          </div>
        )}

        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Roadmap de Execução
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {tasks.map((week, index) => (
              <PhaseCard
                key={index}
                week={week.week}
                phase={week.phase}
                objective={week.objective}
                image={
                  PHASE_IMAGES[week.phase as keyof typeof PHASE_IMAGES]?.[0] ||
                  ""
                }
                isActive={selectedWeek === index}
                onClick={() => setSelectedWeek(index)}
              />
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
          <div className="bg-gradient-to-r from-[#2B5D6B] to-[#1F4452] px-8 py-8 text-white">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="inline-block px-4 py-2 bg-white/20 rounded-full text-sm font-semibold mb-3">
                  SEMANA {currentWeek.week}
                </span>
                <h2 className="text-4xl font-bold">{currentWeek.phase}</h2>
              </div>
              <div className="text-right">
                <p className="text-white/80 text-sm">Fase de Execução</p>
              </div>
            </div>
            <p className="text-lg text-white/90 max-w-3xl">
              <strong>Objetivo:</strong> {currentWeek.objective}
            </p>
          </div>

          <div className="px-8 py-6">
            <WeekProgressIndicator week={currentWeek} />
          </div>

          <div className="px-8 py-8 border-t border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-gray-900">
                Tarefas por Sócio
              </h3>
              <button
                onClick={() => setShowCompletedTasks(!showCompletedTasks)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium transition-colors"
              >
                {showCompletedTasks ? (
                  <>
                    <Eye className="w-4 h-4" />
                    Mostrar Concluídas
                  </>
                ) : (
                  <>
                    <EyeOff className="w-4 h-4" />
                    Ocultar Concluídas
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {displayedWeek.people.map((person, index) => (
                <PersonColumn
                  key={index}
                  person={person}
                  onStatusChange={handleStatusChange}
                />
              ))}
            </div>
          </div>

          <div className="bg-gray-50 px-8 py-6 border-t border-gray-200 flex justify-between items-center flex-wrap gap-4">
            <div className="text-sm text-gray-600">
              <p>
                <strong>💡 Dica:</strong> Clique no checkbox ou status para atualizar o progresso
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-900 rounded-lg font-medium transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Resetar
              </button>
              <button
                onClick={handleDownload}
                className="flex items-center gap-2 px-4 py-2 bg-[#2B5D6B] hover:bg-[#1F4452] text-white rounded-lg font-medium transition-colors"
              >
                <Download className="w-4 h-4" />
                Exportar JSON
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-center gap-2 mb-12">
          {tasks.map((_, index) => (
            <button
              key={index}
              onClick={() => setSelectedWeek(index)}
              className={`w-10 h-10 rounded-full font-bold transition-all ${
                selectedWeek === index
                  ? "bg-[#2B5D6B] text-white shadow-lg"
                  : "bg-white text-gray-600 border border-gray-300 hover:border-[#2B5D6B]"
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg p-6 shadow-md border-l-4 border-gray-400">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="text-lg">📊</span> Status das Tarefas
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>
                <strong>⭕ Pendente:</strong> Não iniciada
              </li>
              <li>
                <strong>⏳ Em Andamento:</strong> Em execução
              </li>
              <li>
                <strong>✅ Concluído:</strong> Finalizada
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-md border-l-4 border-red-400">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="text-lg">🎯</span> Prioridades
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>
                <strong>🔴 Alta:</strong> Crítica para sucesso
              </li>
              <li>
                <strong>🟡 Média:</strong> Importante, não urgente
              </li>
              <li>
                <strong>🟢 Baixa:</strong> Complementar
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-md border-l-4 border-blue-400">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="text-lg">👥</span> Sócios da MHT
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>
                <strong>Henrique:</strong> Estratégia e Vendas
              </li>
              <li>
                <strong>Muriel:</strong> Organização e Execução
              </li>
              <li>
                <strong>Thiago:</strong> Processos e Análise
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-md border-l-4 border-green-400">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="text-lg">✨</span> Como Usar
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>✓ Clique no checkbox para marcar concluído</li>
              <li>✓ Acompanhe o progresso em tempo real</li>
              <li>✓ Exporte dados para análise offline</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}