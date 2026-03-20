import React, { useState } from 'react';
import { SuperAgentNav } from './SuperAgentNav';
import { ContentTeam } from './ContentTeam';
import { Team } from '../data/teams';
import { AgentRole } from '../data/agents';

interface TeamTabProps {
  activeAgents: any[];
  activeWorkflow: any | null;
  allAgents: AgentRole[];
  teams: Team[];
  activeTeamId: string;
  setActiveTeamId: (id: string) => void;
  onCreateTeam: (team: Team) => void;
  onCreateAgent: (agent: AgentRole) => void;
  onUpdateTeam: (team: Team) => void;
  onAddAgent: (agent: any) => void;
  onAddWorkflow: (workflow: any) => void;
  onClearWorkflow: () => void;
}

export const TeamTab: React.FC<TeamTabProps> = ({
  activeAgents,
  activeWorkflow,
  allAgents,
  teams,
  activeTeamId,
  setActiveTeamId,
  onCreateTeam,
  onCreateAgent,
  onUpdateTeam,
  onAddAgent,
  onAddWorkflow,
  onClearWorkflow
}) => {
  const activeTeam = teams.find(t => t.id === activeTeamId) || teams[0];

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#F5F7F9]">
      <div className="p-8 pb-0">
        <SuperAgentNav 
          activeTeamId={activeTeamId} 
          setActiveTeamId={setActiveTeamId} 
          teams={teams}
          onCreateTeam={onCreateTeam}
        />
      </div>
      <div className="flex-1 overflow-hidden">
        <ContentTeam 
          activeAgents={activeAgents}
          activeWorkflow={activeWorkflow}
          onAddAgent={onAddAgent}
          onAddWorkflow={onAddWorkflow}
          onClearWorkflow={onClearWorkflow}
          team={activeTeam}
          allAgents={allAgents}
          onCreateAgent={onCreateAgent}
          onUpdateTeam={onUpdateTeam}
        />
      </div>
    </div>
  );
};
