export interface Task {
  id: string;
  title: string;
  description: string;
  result: string; // Resultado mensurável esperado
  status: "pending" | "in-progress" | "completed";
  priority: "high" | "medium" | "low";
  owner: string; // Responsável direto
}

export interface PersonTasks {
  name: string;
  role: string;
  color: string;
  tasks: Task[];
  deliverable: string;
}

export interface WeekPlan {
  week: number;
  phase: string;
  weekFocus: string; // Foco principal da semana
  objective: string;
  finalDeliverable: string; // Entrega final consolidada da semana
  people: PersonTasks[];
}

export const weeklyPlans: WeekPlan[] = [
  {
    week: 1,
    phase: "VALIDAÇÃO",
    weekFocus: "Identificação e Validação de Produtos",
    objective: "Validar produtos com potencial real de venda",
    finalDeliverable: "Relatório consolidado com Top 3 produtos validados, análise de concorrência, viabilidade financeira e margem de contribuição",
    people: [
      {
        name: "Henrique",
        role: "Estratégia, Vendas, Comunicação",
        color: "#2B5D6B",
        tasks: [
          {
            id: "h1-1",
            title: "Pesquisar 10 produtos tendência",
            description: "Identificar nichos específicos com demanda real",
            result: "Lista de 10 produtos com links, volume de busca e tendência",
            status: "pending",
            priority: "high",
            owner: "Henrique",
          },
          {
            id: "h1-2",
            title: "Analisar 5 concorrentes por produto",
            description: "Estudar estratégia, preço e posicionamento",
            result: "Matriz de 5 concorrentes por produto com preço, diferenciação e gaps",
            status: "pending",
            priority: "high",
            owner: "Henrique",
          },
          {
            id: "h1-3",
            title: "Selecionar Top 3 produtos",
            description: "Baseado em demanda, diferenciação e potencial",
            result: "Documento com Top 3 produtos + justificativa estratégica de cada um",
            status: "pending",
            priority: "high",
            owner: "Henrique",
          },
        ],
        deliverable: "Relatório de Curadoria (Top 3) com justificativa estratégica e análise de concorrência",
      },
      {
        name: "Muriel",
        role: "Organização, Rotina, Execução",
        color: "#8FAF9B",
        tasks: [
          {
            id: "m1-1",
            title: "Estruturar cronograma de reuniões",
            description: "Daily (15min) e semanal (1h) com agenda fixa",
            result: "Calendário compartilhado com 5 daily + 1 reunião semanal agendadas",
            status: "pending",
            priority: "high",
            owner: "Muriel",
          },
          {
            id: "m1-2",
            title: "Mapear e contatar 5 fornecedores",
            description: "Para os 3 produtos do Top 3",
            result: "Planilha com 5 fornecedores: nome, contato, categoria, status de resposta",
            status: "pending",
            priority: "high",
            owner: "Muriel",
          },
          {
            id: "m1-3",
            title: "Organizar repositório de arquivos",
            description: "Drive/Cloud estruturado por fase e semana",
            result: "Pasta compartilhada com estrutura: Fase > Semana > Pessoa > Tipo de arquivo",
            status: "pending",
            priority: "medium",
            owner: "Muriel",
          },
        ],
        deliverable: "Planilha de Fornecedores (5) + Cronograma de Reuniões + Estrutura de Comunicação Interna",
      },
      {
        name: "Thiago",
        role: "Processos, Estrutura, Análise",
        color: "#333333",
        tasks: [
          {
            id: "t1-1",
            title: "Criar calculadora de precificação",
            description: "Incluir custo, impostos, taxas, margem",
            result: "Planilha funcional com fórmulas: Custo + Impostos + Taxas = Preço Final + Margem %",
            status: "pending",
            priority: "high",
            owner: "Thiago",
          },
          {
            id: "t1-2",
            title: "Simular 3 cenários de venda",
            description: "Para cada um dos 10 produtos iniciais",
            result: "Tabela com 10 produtos x 3 cenários (pessimista, realista, otimista) com ROI",
            status: "pending",
            priority: "high",
            owner: "Thiago",
          },
          {
            id: "t1-3",
            title: "Validar viabilidade financeira",
            description: "Do Top 3 selecionado com margem mínima de 30%",
            result: "Relatório com margem de contribuição, break-even e payback para cada produto",
            status: "pending",
            priority: "high",
            owner: "Thiago",
          },
        ],
        deliverable: "Planilha de Viabilidade Financeira com Margem de Contribuição e Análise de Cenários",
      },
    ],
  },
  {
    week: 2,
    phase: "VALIDAÇÃO",
    weekFocus: "Posicionamento de Público e Oferta",
    objective: "Definir para quem vender e como apresentar o produto",
    finalDeliverable: "Documento consolidado com Persona definida, Copy de oferta, Fluxo de logística, KPIs de sucesso e Dashboard de métricas",
    people: [
      {
        name: "Henrique",
        role: "Estratégia, Vendas, Comunicação",
        color: "#2B5D6B",
        tasks: [
          {
            id: "h2-1",
            title: "Definir Persona (ICP) para Top 3",
            description: "Perfil detalhado do cliente ideal",
            result: "Documento com 3 personas: nome, idade, profissão, renda, dor, desejo, objeção",
            status: "pending",
            priority: "high",
            owner: "Henrique",
          },
          {
            id: "h2-2",
            title: "Criar Oferta Irresistível",
            description: "Copy base com gatilhos mentais e diferenciação",
            result: "Headline + Subheadline + 3 benefícios principais + CTA para cada produto",
            status: "pending",
            priority: "high",
            owner: "Henrique",
          },
          {
            id: "h2-3",
            title: "Esboçar 3 roteiros de anúncios",
            description: "Criativos iniciais para Meta/Google",
            result: "3 roteiros com copy, imagem sugerida e CTA para cada produto",
            status: "pending",
            priority: "high",
            owner: "Henrique",
          },
        ],
        deliverable: "Documento de Posicionamento (Persona + Copy + Roteiros de Anúncios)",
      },
      {
        name: "Muriel",
        role: "Organização, Rotina, Execução",
        color: "#8FAF9B",
        tasks: [
          {
            id: "m2-1",
            title: "Solicitar orçamentos formais",
            description: "Prazos de entrega e condições de pagamento",
            result: "Planilha com 5 orçamentos: valor unitário, MOQ, prazo, condicões",
            status: "pending",
            priority: "high",
            owner: "Muriel",
          },
          {
            id: "m2-2",
            title: "Definir fluxo de atendimento",
            description: "Scripts de WhatsApp, e-mail e telefone",
            result: "3 scripts prontos: pré-venda, pós-venda, suporte",
            status: "pending",
            priority: "high",
            owner: "Muriel",
          },
          {
            id: "m2-3",
            title: "Organizar agenda de testes",
            description: "Semana 4 com cronograma de execução",
            result: "Calendário com: data de lançamento, horários de monitoramento, reuniões de ajuste",
            status: "pending",
            priority: "medium",
            owner: "Muriel",
          },
        ],
        deliverable: "Cronograma de Logística (Orçamentos + Fluxo de Atendimento + Agenda de Testes)",
      },
      {
        name: "Thiago",
        role: "Processos, Estrutura, Análise",
        color: "#333333",
        tasks: [
          {
            id: "t2-1",
            title: "Mapear fluxo de caixa projetado",
            description: "Primeiro mês de teste com cenários",
            result: "Planilha com receita, custos, impostos e lucro líquido por dia/semana",
            status: "pending",
            priority: "high",
            owner: "Thiago",
          },
          {
            id: "t2-2",
            title: "Definir KPIs de sucesso",
            description: "CPA máximo, ROAS mínimo, ticket médio",
            result: "Documento com 5 KPIs: meta, fórmula de cálculo, frequência de medição",
            status: "pending",
            priority: "high",
            owner: "Thiago",
          },
          {
            id: "t2-3",
            title: "Configurar ferramentas de análise",
            description: "Pixel, Analytics, CRM e Dashboard",
            result: "Relatório com: ferramentas configuradas, links de acesso, permissões ativas",
            status: "pending",
            priority: "high",
            owner: "Thiago",
          },
        ],
        deliverable: "Dashboard de Métricas (KPIs + Fluxo de Caixa + Ferramentas de Análise)",
      },
    ],
  },
  {
    week: 3,
    phase: "POSICIONAMENTO",
    weekFocus: "Construção de Presença Digital e Canais de Conversão",
    objective: "Estruturar a presença digital e os canais de vendas",
    finalDeliverable: "Ecossistema de vendas operacional: canais de tráfego ativos, checkout funcional, automações configuradas e processos documentados",
    people: [
      {
        name: "Henrique",
        role: "Estratégia, Vendas, Comunicação",
        color: "#2B5D6B",
        tasks: [
          {
            id: "h3-1",
            title: "Supervisionar identidade visual",
            description: "Logo, cores, fontes nos canais",
            result: "Checklist visual: logo em 3 tamanhos, paleta de cores aplicada, tipografia consistente",
            status: "pending",
            priority: "high",
            owner: "Henrique",
          },
          {
            id: "h3-2",
            title: "Configurar contas de anúncios",
            description: "Meta Business Manager e Google Ads",
            result: "Contas criadas, pixels instalados, orçamentos definidos, campanhas estruturadas",
            status: "pending",
            priority: "high",
            owner: "Henrique",
          },
          {
            id: "h3-3",
            title: "Validar comunicação visual",
            description: "Landing pages, e-mails, anúncios",
            result: "Aprovação visual: 3 landing pages + 5 templates de e-mail + 10 criativos de anúncio",
            status: "pending",
            priority: "high",
            owner: "Henrique",
          },
        ],
        deliverable: "Canais de Tráfago Configurados (Meta + Google Ads + Identidade Visual)",
      },
      {
        name: "Muriel",
        role: "Organização, Rotina, Execução",
        color: "#8FAF9B",
        tasks: [
          {
            id: "m3-1",
            title: "Configurar plataforma de vendas",
            description: "Checkout, integrações com pagamento e CRM",
            result: "Checkout funcional: 3 produtos, 2 formas de pagamento, integração com CRM",
            status: "pending",
            priority: "high",
            owner: "Muriel",
          },
          {
            id: "m3-2",
            title: "Garantir alinhamento de estoque",
            description: "Fornecedor pronto, quantidade mínima garantida",
            result: "Confirmação de estoque: quantidade, prazo de entrega, contato de emergência",
            status: "pending",
            priority: "high",
            owner: "Muriel",
          },
          {
            id: "m3-3",
            title: "Revisar links e automações",
            description: "E-mail, WhatsApp, SMS, notificações",
            result: "Teste de 5 fluxos: confirmação, entrega, suporte, upsell, retenção",
            status: "pending",
            priority: "high",
            owner: "Muriel",
          },
        ],
        deliverable: "Ecossistema de Vendas Operacional (Checkout + Estoque + Automações)",
      },
      {
        name: "Thiago",
        role: "Processos, Estrutura, Análise",
        color: "#333333",
        tasks: [
          {
            id: "t3-1",
            title: "Documentar processo de compra",
            description: "Do clique à entrega com SLAs",
            result: "Manual com 8 etapas: clique, carrinho, checkout, confirmação, entrega, suporte",
            status: "pending",
            priority: "high",
            owner: "Thiago",
          },
          {
            id: "t3-2",
            title: "Configurar automação fiscal",
            description: "Notas fiscais e conciliação bancária",
            result: "Sistema testado: 3 notas fiscais emitidas, conciliação realizada",
            status: "pending",
            priority: "high",
            owner: "Thiago",
          },
          {
            id: "t3-3",
            title: "Teste de estresse no checkout",
            description: "5 compras teste com validações",
            result: "Relatório: 5 compras concluídas, 0 erros, tempo médio de checkout < 3min",
            status: "pending",
            priority: "high",
            owner: "Thiago",
          },
        ],
        deliverable: "Manual de Processos Operacionais (v1) + Testes de Checkout",
      },
    ],
  },
  {
    week: 4,
    phase: "TESTE",
    weekFocus: "Lançamento MVP e Coleta de Dados Reais",
    objective: "Colocar o produto no mercado e validar com dados reais",
    finalDeliverable: "Relatório executivo com performance financeira, feedback de mercado, gargalos identificados e recomendação de escala ou pivô",
    people: [
      {
        name: "Henrique",
        role: "Estratégia, Vendas, Comunicação",
        color: "#2B5D6B",
        tasks: [
          {
            id: "h4-1",
            title: "Subir primeiras campanhas",
            description: "Tráfego pago com orçamento de teste",
            result: "3 campanhas ativas: Meta (50%), Google (30%), Retargeting (20%)",
            status: "pending",
            priority: "high",
            owner: "Henrique",
          },
          {
            id: "h4-2",
            title: "Monitorar performance diária",
            description: "CTR, CPC, conversão, ROAS",
            result: "Relatório diário: 7 dias de dados com ajustes de copy/criativo",
            status: "pending",
            priority: "high",
            owner: "Henrique",
          },
          {
            id: "h4-3",
            title: "Coletar feedback de clientes",
            description: "Leads, compradores e não-compradores",
            result: "Documento com 20+ feedbacks: objetos, dúvidas, sugestões",
            status: "pending",
            priority: "high",
            owner: "Henrique",
          },
        ],
        deliverable: "Campanhas Ativas + Relatório de Performance + Feedback de Mercado",
      },
      {
        name: "Muriel",
        role: "Organização, Rotina, Execução",
        color: "#8FAF9B",
        tasks: [
          {
            id: "m4-1",
            title: "Gerenciar processamento de pedidos",
            description: "Recebimento, confirmação, entrega",
            result: "Todos os pedidos processados: 100% confirmação, 100% entrega no prazo",
            status: "pending",
            priority: "high",
            owner: "Muriel",
          },
          {
            id: "m4-2",
            title: "Garantir suporte ao cliente",
            description: "Resposta < 2h, satisfação > 90%",
            result: "Relatório de suporte: tempo médio de resposta, taxa de resolução, NPS",
            status: "pending",
            priority: "high",
            owner: "Muriel",
          },
          {
            id: "m4-3",
            title: "Manter checklist de execução",
            description: "Daily com status de tarefas",
            result: "7 checklists diários preenchidos com 100% de rastreabilidade",
            status: "pending",
            priority: "medium",
            owner: "Muriel",
          },
        ],
        deliverable: "Relatório de Operação (Pedidos + Suporte + Satisfação do Cliente)",
      },
      {
        name: "Thiago",
        role: "Processos, Estrutura, Análise",
        color: "#333333",
        tasks: [
          {
            id: "t4-1",
            title: "Analisar ROI diariamente",
            description: "Receita vs. Gasto em anúncios",
            result: "Dashboard com 7 dias: ROI diário, CPA, LTV, payback",
            status: "pending",
            priority: "high",
            owner: "Thiago",
          },
          {
            id: "t4-2",
            title: "Identificar gargalos no funil",
            description: "Taxa de conversão por etapa",
            result: "Análise: clique→carrinho, carrinho→checkout, checkout→compra",
            status: "pending",
            priority: "high",
            owner: "Thiago",
          },
          {
            id: "t4-3",
            title: "Consolidar dados para decisão",
            description: "Escalar, pivotar ou parar",
            result: "Relatório executivo com recomendação clara e próximos passos",
            status: "pending",
            priority: "high",
            owner: "Thiago",
          },
        ],
        deliverable: "Relatório de Performance Financeira + Análise de Funil + Recomendação de Escala",
      },
    ],
  },
];
