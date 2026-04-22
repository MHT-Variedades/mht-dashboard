import { PersonTasks, Task } from "@/data/tasks";
import TaskCard from "./TaskCard";
import { CheckCircle2, Clock, Circle, TrendingUp } from "lucide-react";

interface PersonColumnProps {
  person: PersonTasks;
  onStatusChange?: (taskId: string, newStatus: Task["status"]) => void;
}

export default function PersonColumn({
  person,
  onStatusChange,
}: PersonColumnProps) {
  const completedCount = person.tasks.filter(
    (t) => t.status === "completed"
  ).length;
  const inProgressCount = person.tasks.filter(
    (t) => t.status === "in-progress"
  ).length;
  const pendingCount = person.tasks.filter(
    (t) => t.status === "pending"
  ).length;
  const totalTasks = person.tasks.length;
  const progressPercent = Math.round((completedCount / totalTasks) * 100);

  // Cálculo de velocidade (tarefas em andamento + concluídas)
  const activeTasksCount = inProgressCount + completedCount;
  const velocityPercent = Math.round((activeTasksCount / totalTasks) * 100);

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden flex flex-col h-full shadow-sm hover:shadow-md transition-shadow">
      {/* Header da coluna */}
      <div className="p-4 border-b border-gray-200" style={{ backgroundColor: person.color + "15" }}>
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-4 h-4 rounded-full"
            style={{ backgroundColor: person.color }}
          />
          <div>
            <h3 className="font-bold text-gray-900 text-sm">{person.name}</h3>
            <p className="text-xs text-gray-600">{person.role}</p>
          </div>
        </div>

        {/* Barra de progresso principal */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-semibold text-gray-700">
              Conclusão
            </span>
            <span className="text-xs font-bold text-gray-900">
              {completedCount}/{totalTasks}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div
              className="h-2.5 rounded-full transition-all"
              style={{
                width: `${progressPercent}%`,
                backgroundColor: person.color,
              }}
            />
          </div>
          <p className="text-xs text-gray-600 mt-1">{progressPercent}% concluído</p>
        </div>

        {/* Barra de velocidade (em andamento) */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-semibold text-gray-700 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> Velocidade
            </span>
            <span className="text-xs font-bold text-gray-900">
              {activeTasksCount}/{totalTasks}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div
              className="h-2.5 rounded-full transition-all"
              style={{
                width: `${velocityPercent}%`,
                backgroundColor: person.color + "99",
              }}
            />
          </div>
          <p className="text-xs text-gray-600 mt-1">{velocityPercent}% em movimento</p>
        </div>

        {/* Estatísticas em cards */}
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-white rounded p-2 text-center border border-gray-200">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Circle className="w-3 h-3 text-gray-400" />
            </div>
            <p className="text-lg font-bold text-gray-900">{pendingCount}</p>
            <p className="text-xs text-gray-600">Pendente</p>
          </div>
          <div className="bg-white rounded p-2 text-center border border-blue-200">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Clock className="w-3 h-3 text-blue-500" />
            </div>
            <p className="text-lg font-bold text-blue-600">{inProgressCount}</p>
            <p className="text-xs text-gray-600">Em Andamento</p>
          </div>
          <div className="bg-white rounded p-2 text-center border border-green-200">
            <div className="flex items-center justify-center gap-1 mb-1">
              <CheckCircle2 className="w-3 h-3 text-green-500" />
            </div>
            <p className="text-lg font-bold text-green-600">{completedCount}</p>
            <p className="text-xs text-gray-600">Concluído</p>
          </div>
        </div>
      </div>

      {/* Lista de tarefas */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {person.tasks.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p className="text-sm">Nenhuma tarefa nesta semana</p>
          </div>
        ) : (
          person.tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              personColor={person.color}
              onStatusChange={onStatusChange}
            />
          ))
        )}
      </div>

      {/* Entrega esperada */}
      <div className="p-4 border-t border-gray-200 bg-gradient-to-br from-gray-50 to-gray-100">
        <p className="text-xs font-semibold text-gray-700 mb-2 flex items-center gap-2">
          <span className="text-lg">📦</span> Entrega Esperada
        </p>
        <p className="text-xs text-gray-700 leading-relaxed font-medium">
          {person.deliverable}
        </p>
      </div>
    </div>
  );
}
