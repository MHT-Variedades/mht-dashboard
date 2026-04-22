import { Task } from "@/data/tasks";
import { CheckCircle2, Circle, Clock, Check } from "lucide-react";

interface TaskCardProps {
  task: Task;
  personColor: string;
  onStatusChange?: (taskId: string, newStatus: Task["status"]) => void;
}

export default function TaskCard({
  task,
  personColor,
  onStatusChange,
}: TaskCardProps) {
  const statusIcons = {
    pending: <Circle className="w-4 h-4" />,
    "in-progress": <Clock className="w-4 h-4 animate-spin" />,
    completed: <CheckCircle2 className="w-4 h-4" />,
  };

  const statusColors = {
    pending: "bg-gray-100 text-gray-600 hover:bg-gray-200",
    "in-progress": "bg-blue-100 text-blue-600 hover:bg-blue-200",
    completed: "bg-green-100 text-green-600 hover:bg-green-200",
  };

  const statusLabels = {
    pending: "Pendente",
    "in-progress": "Em Andamento",
    completed: "Concluído",
  };

  const handleCycleStatus = () => {
    if (!onStatusChange) return;

    const statusCycle: Task["status"][] = [
      "pending",
      "in-progress",
      "completed",
    ];
    const currentIndex = statusCycle.indexOf(task.status);
    const nextStatus = statusCycle[(currentIndex + 1) % statusCycle.length];
    onStatusChange(task.id, nextStatus);
  };

  const isCompleted = task.status === "completed";

  return (
    <div
      className={`border rounded-lg p-4 transition-all ${
        isCompleted
          ? "bg-green-50 border-green-200 opacity-75"
          : "bg-white border-gray-200 hover:shadow-md"
      }`}
    >
      {/* Header com checkbox e título */}
      <div className="flex items-start gap-3 mb-3">
        <button
          onClick={handleCycleStatus}
          className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
            isCompleted
              ? "bg-green-500 border-green-500"
              : "border-gray-300 hover:border-green-400"
          }`}
        >
          {isCompleted && <Check className="w-3 h-3 text-white" />}
        </button>

        <div className="flex-1 min-w-0">
          <h4
            className={`font-semibold text-sm ${
              isCompleted
                ? "text-gray-600 line-through"
                : "text-gray-900"
            }`}
          >
            {task.title}
          </h4>
          <p className={`text-xs mt-1 ${isCompleted ? "text-gray-500" : "text-gray-600"}`}>
            {task.description}
          </p>
        </div>

        <div
          className="w-1 h-12 rounded-full flex-shrink-0"
          style={{ backgroundColor: personColor }}
        />
      </div>

      {/* Resultado mensurável */}
      <div className="mb-3 p-2 bg-blue-50 rounded border border-blue-100">
        <p className="text-xs font-semibold text-blue-900 mb-1">📊 Resultado Esperado:</p>
        <p className={`text-xs leading-relaxed ${isCompleted ? "text-gray-600" : "text-blue-800"}`}>
          {task.result}
        </p>
      </div>

      {/* Responsável */}
      <div className="mb-3 flex items-center gap-2">
        <span className="text-xs font-semibold text-gray-700">👤 Responsável:</span>
        <span
          className="text-xs font-bold px-2 py-1 rounded-full text-white"
          style={{ backgroundColor: personColor }}
        >
          {task.owner}
        </span>
      </div>

      {/* Footer com status e prioridade */}
      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
        <button
          onClick={handleCycleStatus}
          className={`flex items-center gap-2 px-2 py-1 rounded-md text-xs font-medium transition-colors ${statusColors[task.status]}`}
        >
          {statusIcons[task.status]}
          {statusLabels[task.status]}
        </button>

        <span
          className={`text-xs font-semibold px-2 py-1 rounded ${
            task.priority === "high"
              ? "bg-red-100 text-red-700"
              : task.priority === "medium"
                ? "bg-yellow-100 text-yellow-700"
                : "bg-gray-100 text-gray-700"
          }`}
        >
          {task.priority === "high"
            ? "🔴 Alta"
            : task.priority === "medium"
              ? "🟡 Média"
              : "🟢 Baixa"}
        </span>
      </div>
    </div>
  );
}
