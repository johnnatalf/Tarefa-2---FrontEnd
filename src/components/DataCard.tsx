import React from 'react';

// Interface para tipagem rigorosa do item de dados
interface CardData {
  id: number | string;
  title: string;
  value: string | number;
  description: string;
  category: string;
  isUrgent?: boolean; // Renderização condicional baseada em status
}

// Interface para as Props do Componente
interface DataCardProps {
  item: CardData;
  headerBgColor?: 'primary' | 'danger' | 'success' | 'warning' | 'info';
  onActionClick?: (id: number | string) => void; // Definição de tipo para função de callback
}

export const DataCard: React.FC<DataCardProps> = ({
  item,
  headerBgColor = 'primary',
  onActionClick
}) => {
  return (
    <div className="card h-100 shadow-sm border-0 transition-all">
      {/* Topo do Card colorido dinamicamente pelas classes do Bootstrap */}
      <div className={`card-header bg-${headerBgColor} text-white py-3`}>
        <div className="d-flex justify-content-between align-items-center">
          <span className="badge bg-light text-dark text-uppercase fw-bold text-xs">
            {item.category}
          </span>
          
          {/* Renderização Condicional Inline: badge de urgência */}
          {item.isUrgent && (
            <span className="badge bg-danger animate-pulse">
              <i className="bi bi-lightning-fill me-1"></i>Crítico
            </span>
          )}
        </div>
      </div>

      {/* Corpo do Card */}
      <div className="card-body d-flex flex-column justify-content-between">
        <div>
          <h5 className="card-title text-secondary h6 mb-1 text-uppercase fw-semibold">
            {item.title}
          </h5>
          <p className="display-6 fw-bold my-2 text-dark">
            {item.value}
          </p>
          <p className="card-text text-muted small">
            {item.description}
          </p>
        </div>

        {/* Botão de Ação Opcional com Callback */}
        {onActionClick && (
          <div className="mt-3 pt-3 border-top">
            <button 
              className={`btn btn-outline-${headerBgColor} btn-sm w-100 d-flex align-items-center justify-content-center gap-2`}
              onClick={() => onActionClick(item.id)}
            >
              <span>Visualizar Detalhes</span>
              <i className="bi bi-arrow-right-short"></i>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};