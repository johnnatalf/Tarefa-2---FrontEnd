import React from 'react';

// Interface para definir os tipos das Props do Cabeçalho
interface HeaderProps {
  systemName: string;
  userName?: string; // Prop opcional (marcada com ?)
  showWarning?: boolean; // Prop opcional para controle de renderização condicional
  warningMessage?: string;
}

export const Header: React.FC<HeaderProps> = ({
  systemName,
  userName = 'Visitante', // Valor padrão caso não seja enviado
  showWarning = false,
  warningMessage
}) => {
  return (
    <header className="bg-dark text-white py-4 mb-4 shadow-sm">
      <div className="container">
        <div className="row align-items-center">
          {/* Nome do Sistema */}
          <div className="col-md-6 text-center text-md-start">
            <h1 className="h3 mb-0 d-flex align-items-center justify-content-center justify-content-md-start gap-2">
              <i className="bi bi-shield-check text-warning"></i>
              <span>{systemName}</span>
            </h1>
          </div>
          
          {/* Boas-vindas ao Usuário */}
          <div className="col-md-6 text-center text-md-end mt-2 mt-md-0">
            <span className="fs-5 text-secondary">
              Olá, <strong className="text-white">{userName}</strong>!
            </span>
          </div>
        </div>

        {/* Renderização Condicional: Exibe o alerta apenas se showWarning for true */}
        {showWarning && warningMessage && (
          <div className="alert alert-warning alert-dismissible fade show mt-3 mb-0 text-dark border-0 shadow-sm" role="alert">
            <i className="bi bi-exclamation-triangle-fill me-2"></i>
            <strong>Atenção:</strong> {warningMessage}
          </div>
        )}
      </div>
    </header>
  );
};