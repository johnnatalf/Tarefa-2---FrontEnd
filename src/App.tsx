import React, { useState } from 'react';
import { Header } from './components/Header';
import { DataCard } from './components/DataCard';

const App: React.FC = () => {
  // Simulando dados vindo de uma API ou Banco de Dados (ex: métricas escolares)
  const [metrics] = useState([
    {
      id: "met-01",
      title: "Taxa de Evasão Geral",
      value: "4.2%",
      description: "Percentual acumulado de alunos evadidos no semestre vigente.",
      category: "Métricas",
      isUrgent: false
    },
    {
      id: "met-02",
      title: "Alunos em Alerta Alto",
      value: "128",
      description: "Estudantes com mais de 5 faltas consecutivas sem justificativa.",
      category: "Alertas",
      isUrgent: true // Disparará a renderização condicional do badge vermelho
    },
    {
      id: "met-03",
      title: "Intervenções Realizadas",
      value: "84",
      description: "Contatos e reuniões pedagógicas agendadas com responsáveis.",
      category: "Ações",
      isUrgent: false
    }
  ]);

  // Função tratadora de eventos para demonstrar passagem de callbacks via props
  const handleDetailsClick = (id: string | number) => {
    alert(`Buscando dados detalhados para o indicador: ${id}`);
  };

  return (
    <div className="min-vh-100 bg-light">
      {/* 1. Componente Cabeçalho */}
      <Header 
        systemName="EduAlerta Analytics" 
        userName="Johnnata" 
        showWarning={true}
        warningMessage="Sincronização pendente com o banco de dados da Secretaria da Educação."
      />

      {/* Conteúdo Principal */}
      <main className="container py-4">
        <div className="row mb-4">
          <div className="col-12 text-center text-md-start">
            <h2 className="h4 fw-bold text-dark mb-1">Painel de Monitoramento</h2>
            <p className="text-muted small">Indicadores em tempo real baseados na frequência escolar.</p>
          </div>
        </div>

        {/* Grade Responsiva com Bootstrap (Grid Row/Col) */}
        <div className="row g-4">
          {metrics.map((metric) => (
            <div key={metric.id} className="col-12 col-md-6 col-lg-4">
              {/* 2. Componente Reutilizável DataCard */}
              <DataCard 
                item={metric} 
                headerBgColor={metric.isUrgent ? 'danger' : 'primary'}
                onActionClick={handleDetailsClick}
              />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default App;