import React from 'react';
import { Users, Clapperboard, Sparkles, Plus } from 'lucide-react';
import { Team } from '../data/teams';

interface SuperAgentNavProps {
  activeTeamId: string;
  setActiveTeamId: (id: string) => void;
  teams: Team[];
  onCreateTeam: (team: Team) => void;
}

export const SuperAgentNav: React.FC<SuperAgentNavProps> = ({ 
  activeTeamId, 
  setActiveTeamId, 
  teams,
  onCreateTeam
}) => {
  const handleCreateTeam = () => {
    const name = prompt("请输入新团队名称:");
    if (name) {
      const newTeam: Team = {
        id: `custom_${Date.now()}`,
        name,
        icon: Users,
        agentIds: [],
        description: "自定义超级员工团队",
        color: "indigo"
      };
      onCreateTeam(newTeam);
    }
  };

  return (
    <div className="flex gap-4 mb-8 overflow-x-auto pb-4 custom-scrollbar">
      {teams.map((team) => (
        <button
          key={team.id}
          onClick={() => setActiveTeamId(team.id)}
          className={`min-w-[280px] flex items-center gap-4 p-6 rounded-3xl border-2 transition-all text-left group shrink-0 ${
            activeTeamId === team.id 
              ? `border-${team.color}-500 bg-white shadow-xl` 
              : 'border-transparent bg-white/50 hover:bg-white hover:border-gray-200'
          }`}
        >
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${
            activeTeamId === team.id 
              ? `bg-${team.color}-600 text-white shadow-lg shadow-${team.color}-100` 
              : `bg-${team.color}-50 text-${team.color}-600 group-hover:scale-110`
          }`}>
            <team.icon size={28} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className={`font-bold text-lg ${activeTeamId === team.id ? 'text-gray-900' : 'text-gray-600'}`}>
                {team.name}
              </span>
              {activeTeamId === team.id && <Sparkles size={14} className={`text-${team.color}-500 animate-pulse`} />}
            </div>
            <p className="text-xs text-gray-400 mt-1 line-clamp-1">{team.description}</p>
          </div>
        </button>
      ))}

      <button
        onClick={handleCreateTeam}
        className="min-w-[200px] flex items-center justify-center gap-3 p-6 rounded-3xl border-2 border-dashed border-gray-200 hover:border-indigo-500 hover:bg-indigo-50 transition-all text-indigo-600 group shrink-0"
      >
        <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center group-hover:scale-110 transition-transform">
          <Plus size={24} />
        </div>
        <span className="font-bold">新建团队</span>
      </button>
    </div>
  );
};
