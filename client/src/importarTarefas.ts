import { supabase } from "./supabase";
import { weeklyPlans } from "@/data/tasks";

const statusMap: Record<string, string> = {
  pending: "Pendente",
  "in-progress": "Em Andamento",
  completed: "Concluído",
};

const priorityMap: Record<string, string> = {
  high: "Alta",
  medium: "Média",
  low: "Baixa",
};

async function importarTarefas() {
  const registros = weeklyPlans.flatMap((weekPlan) =>
    weekPlan.people.flatMap((person) =>
      person.tasks.map((task) => ({
        "Título": task.title,
        "Descrição": task.description,
        "Resultado": task.result,
        "Status": statusMap[task.status],
        "Prioridade": priorityMap[task.priority],
        "Nome": task.owner,
        week: weekPlan.week,
        phase: weekPlan.phase,
      }))
    )
  );

  console.log("Total de registros para importar:", registros.length);
  console.log(registros);

  const { data, error } = await supabase.from("Tarefas").insert(registros);

  if (error) {
    console.error("Erro ao importar tarefas:", error);
  } else {
    console.log("Importação concluída com sucesso:", data);
  }
}

importarTarefas();