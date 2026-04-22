interface PhaseCardProps {
  week: number;
  phase: string;
  objective: string;
  image: string;
  isActive: boolean;
  onClick: () => void;
}

export default function PhaseCard({
  week,
  phase,
  objective,
  image,
  isActive,
  onClick,
}: PhaseCardProps) {
  return (
    <button
      onClick={onClick}
      className={`relative overflow-hidden rounded-lg transition-all duration-300 h-48 group ${
        isActive
          ? "ring-2 ring-offset-2 ring-[#2B5D6B] shadow-lg"
          : "shadow-md hover:shadow-lg"
      }`}
    >
      {/* Imagem de fundo */}
      <img
        src={image}
        alt={phase}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      />

      {/* Overlay escuro */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

      {/* Conteúdo */}
      <div className="absolute inset-0 p-4 flex flex-col justify-between">
        <div>
          <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-bold rounded-full">
            SEMANA {week}
          </span>
        </div>

        <div className="text-left">
          <h3 className="text-xl font-bold text-white mb-2">{phase}</h3>
          <p className="text-sm text-white/90 line-clamp-2">{objective}</p>
        </div>
      </div>

      {/* Indicador de ativo */}
      {isActive && (
        <div className="absolute top-4 right-4 w-3 h-3 bg-white rounded-full animate-pulse" />
      )}
    </button>
  );
}
