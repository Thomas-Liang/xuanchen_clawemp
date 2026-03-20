import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Workflow, 
  FileText, 
  Layers, 
  ImageIcon, 
  Video, 
  Activity, 
  Cpu,
  ChevronRight,
  Plus,
  Sparkles,
  Zap,
  CheckCircle2,
  Clock,
  User,
  Globe,
  MessageCircle,
  PlusCircle,
  Settings2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Team } from '../data/teams';
import { AgentRole } from '../data/agents';

interface ContentTeamProps {
  activeAgents?: any[];
  activeWorkflow?: any | null;
  onAddAgent?: (agent: any) => void;
  onAddWorkflow?: (workflow: any) => void;
  onClearWorkflow?: () => void;
  team: Team;
  allAgents: AgentRole[];
  onCreateAgent: (agent: AgentRole) => void;
  onUpdateTeam: (team: Team) => void;
}

export const ContentTeam: React.FC<ContentTeamProps> = ({ 
  activeAgents = [], 
  activeWorkflow = null,
  onAddAgent, 
  onAddWorkflow,
  onClearWorkflow,
  team,
  allAgents,
  onCreateAgent,
  onUpdateTeam
}) => {
  const [activeRole, setActiveRole] = useState<string | null>(null);
  const [isDispatching, setIsDispatching] = useState(false);
  const [dispatchStep, setDispatchStep] = useState(0);
  const [isWorkflowModalOpen, setIsWorkflowModalOpen] = useState(false);
  const [workflowSteps, setWorkflowSteps] = useState<any[]>([]);
  const [workflowName, setWorkflowName] = useState(`新${team.name}工作流`);
  
  const [isAddAgentModalOpen, setIsAddAgentModalOpen] = useState(false);
  const [isCreateAgentModalOpen, setIsCreateAgentModalOpen] = useState(false);

  // Filter roles for the current team
  const roles = allAgents.filter(agent => team.agentIds.includes(agent.id));

  const handleStartDispatch = () => {
    if (roles.length === 0) return;
    setIsDispatching(true);
    setDispatchStep(0);
    const interval = setInterval(() => {
      setDispatchStep(prev => {
        if (prev >= roles.length - 1) {
          clearInterval(interval);
          setTimeout(() => setIsDispatching(false), 2000);
          return prev;
        }
        return prev + 1;
      });
    }, 1500);
  };

  const handleBuildWorkflow = (role: AgentRole) => {
    setWorkflowSteps([{ agentId: role.id, agentName: role.name, task: role.position }]);
    setIsWorkflowModalOpen(true);
  };

  const addStep = (role: AgentRole) => {
    setWorkflowSteps([...workflowSteps, { agentId: role.id, agentName: role.name, task: role.position }]);
  };

  const removeStep = (index: number) => {
    setWorkflowSteps(workflowSteps.filter((_, i) => i !== index));
  };

  const saveWorkflow = () => {
    if (onAddWorkflow) {
      onAddWorkflow({
        id: Date.now().toString(),
        name: workflowName,
        steps: workflowSteps
      });
    }
    setIsWorkflowModalOpen(false);
  };

  const handleAddAgentToTeam = (agentId: string) => {
    if (team.agentIds.includes(agentId)) return;
    const updatedTeam = {
      ...team,
      agentIds: [...team.agentIds, agentId]
    };
    onUpdateTeam(updatedTeam);
    setIsAddAgentModalOpen(false);
  };

  const handleCreateNewAgent = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newAgent: AgentRole = {
      id: `custom_agent_${Date.now()}`,
      name: formData.get('name') as string,
      position: formData.get('position') as string,
      description: formData.get('description') as string,
      output: formData.get('output') as string,
      icon: User,
      color: team.color,
      tag: '自定义'
    };
    onCreateAgent(newAgent);
    handleAddAgentToTeam(newAgent.id);
    setIsCreateAgentModalOpen(false);
  };

  // Helper for dynamic colors
  const getColorClass = (color: string, type: 'bg' | 'text' | 'border' | 'shadow' | 'ring', intensity: number = 600) => {
    const base = `${type}-${color}-${intensity}`;
    if (type === 'shadow') return `shadow-${color}-${intensity / 3}`;
    return base;
  };

  return (
    <div className="flex flex-col h-full bg-[#F5F7F9] p-8 overflow-y-auto custom-scrollbar relative">
      {/* Workflow Builder Modal */}
      <AnimatePresence>
        {isWorkflowModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[80vh]"
            >
              <div className={`p-6 border-b flex items-center justify-between ${getColorClass(team.color, 'bg')} text-white`}>
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Workflow size={24} />
                  分工建流程
                </h2>
                <button onClick={() => setIsWorkflowModalOpen(false)} className="hover:bg-white/20 p-2 rounded-full transition-colors">
                  <Plus className="rotate-45" size={24} />
                </button>
              </div>
              
              <div className="p-6 flex-1 overflow-y-auto custom-scrollbar">
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">流程名称</label>
                  <input 
                    type="text" 
                    value={workflowName}
                    onChange={(e) => setWorkflowName(e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 ${getColorClass(team.color, 'ring')} focus:border-transparent outline-none transition-all`}
                  />
                </div>

                <div className="space-y-4">
                  <label className="block text-sm font-medium text-gray-700">执行步骤</label>
                  {workflowSteps.map((step, index) => (
                    <motion.div 
                      key={index}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100 group"
                    >
                      <div className={`w-8 h-8 rounded-full ${getColorClass(team.color, 'bg', 100)} ${getColorClass(team.color, 'text')} flex items-center justify-center font-bold text-sm`}>
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-gray-800">{step.agentName}</div>
                        <div className="text-sm text-gray-500">{step.task}</div>
                      </div>
                      <button 
                        onClick={() => removeStep(index)}
                        className="p-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                      >
                        <Plus className="rotate-45" size={20} />
                      </button>
                    </motion.div>
                  ))}
                  
                  <div className="pt-4 border-t">
                    <p className="text-xs text-gray-400 mb-3 uppercase tracking-wider font-bold">添加下一步</p>
                    <div className="grid grid-cols-2 gap-2">
                      {roles.map(role => (
                        <button
                          key={role.id}
                          onClick={() => addStep(role)}
                          className={`flex items-center gap-2 p-2 rounded-xl hover:${getColorClass(team.color, 'bg', 50)} text-left transition-all border border-transparent hover:${getColorClass(team.color, 'border', 100)}`}
                        >
                          <div className={`p-1.5 rounded-lg ${getColorClass(role.color, 'bg', 100)} ${getColorClass(role.color, 'text')}`}>
                            <role.icon size={16} />
                          </div>
                          <span className="text-sm font-medium text-gray-700">{role.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 border-t bg-gray-50 flex gap-3">
                <button 
                  onClick={() => setIsWorkflowModalOpen(false)}
                  className="flex-1 py-3 rounded-xl font-bold text-gray-600 hover:bg-gray-100 transition-all"
                >
                  取消
                </button>
                <button 
                  onClick={saveWorkflow}
                  disabled={workflowSteps.length === 0}
                  className={`flex-1 py-3 rounded-xl font-bold ${getColorClass(team.color, 'bg')} text-white hover:${getColorClass(team.color, 'bg', 700)} transition-all shadow-lg ${getColorClass(team.color, 'shadow', 200)} disabled:opacity-50 disabled:shadow-none`}
                >
                  保存并启用
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Existing Agent Modal */}
      <AnimatePresence>
        {isAddAgentModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col max-h-[80vh]"
            >
              <div className={`p-6 border-b flex items-center justify-between ${getColorClass(team.color, 'bg')} text-white`}>
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <PlusCircle size={24} />
                  添加现有超级员工
                </h2>
                <button onClick={() => setIsAddAgentModalOpen(false)} className="hover:bg-white/20 p-2 rounded-full transition-colors">
                  <Plus className="rotate-45" size={24} />
                </button>
              </div>
              <div className="p-6 overflow-y-auto custom-scrollbar">
                <div className="space-y-2">
                  {allAgents.filter(a => !team.agentIds.includes(a.id)).map(agent => (
                    <button
                      key={agent.id}
                      onClick={() => handleAddAgentToTeam(agent.id)}
                      className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 text-left transition-all border border-transparent hover:border-gray-100 group"
                    >
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${getColorClass(agent.color, 'bg', 100)} ${getColorClass(agent.color, 'text')}`}>
                        <agent.icon size={24} />
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-gray-800">{agent.name}</div>
                        <div className="text-xs text-gray-500">{agent.position}</div>
                      </div>
                      <Plus size={20} className="text-gray-300 group-hover:text-blue-500" />
                    </button>
                  ))}
                  {allAgents.filter(a => !team.agentIds.includes(a.id)).length === 0 && (
                    <div className="text-center py-10 text-gray-400">
                      没有更多可添加的员工
                    </div>
                  )}
                </div>
              </div>
              <div className="p-6 border-t bg-gray-50">
                <button 
                  onClick={() => {
                    setIsAddAgentModalOpen(false);
                    setIsCreateAgentModalOpen(true);
                  }}
                  className={`w-full py-3 rounded-xl font-bold border-2 border-dashed ${getColorClass(team.color, 'border')} ${getColorClass(team.color, 'text')} hover:${getColorClass(team.color, 'bg', 50)} transition-all flex items-center justify-center gap-2`}
                >
                  <Plus size={20} />
                  创建全新超级员工
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Create New Agent Modal */}
      <AnimatePresence>
        {isCreateAgentModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col max-h-[80vh]"
            >
              <div className={`p-6 border-b flex items-center justify-between ${getColorClass(team.color, 'bg')} text-white`}>
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <User size={24} />
                  创建全新超级员工
                </h2>
                <button onClick={() => setIsCreateAgentModalOpen(false)} className="hover:bg-white/20 p-2 rounded-full transition-colors">
                  <Plus className="rotate-45" size={24} />
                </button>
              </div>
              <form onSubmit={handleCreateNewAgent} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">员工名称</label>
                  <input required name="name" type="text" placeholder="例如：金牌文案" className="w-full px-4 py-2 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">职位/核心能力</label>
                  <input required name="position" type="text" placeholder="例如：负责撰写高转化文案" className="w-full px-4 py-2 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">详细描述</label>
                  <textarea required name="description" rows={3} placeholder="详细描述该员工的工作职责和专业背景..." className="w-full px-4 py-2 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">核心产出</label>
                  <input required name="output" type="text" placeholder="例如：营销文案、详情页脚本" className="w-full px-4 py-2 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div className="pt-4 flex gap-3">
                  <button type="button" onClick={() => setIsCreateAgentModalOpen(false)} className="flex-1 py-3 rounded-xl font-bold text-gray-600 hover:bg-gray-100 transition-all">取消</button>
                  <button type="submit" className={`flex-1 py-3 rounded-xl font-bold ${getColorClass(team.color, 'bg')} text-white hover:${getColorClass(team.color, 'bg', 700)} transition-all shadow-lg ${getColorClass(team.color, 'shadow', 200)}`}>确认创建</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="max-w-6xl mx-auto w-full">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-4">
            <div className={`w-16 h-16 rounded-3xl ${getColorClass(team.color, 'bg', 100)} ${getColorClass(team.color, 'text')} flex items-center justify-center shadow-sm`}>
              <team.icon size={36} />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
                {team.name}
              </h1>
              <p className="text-gray-500 mt-1">{team.description}</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => setIsAddAgentModalOpen(true)}
              className="px-6 py-4 rounded-2xl font-bold flex items-center gap-2 transition-all bg-white border-2 border-gray-100 text-gray-600 hover:border-gray-200 hover:bg-gray-50"
            >
              <PlusCircle size={20} />
              添加员工
            </button>
            <button 
              onClick={handleStartDispatch}
              disabled={isDispatching}
              className={`px-8 py-4 rounded-2xl font-bold flex items-center gap-2 transition-all shadow-lg ${
                isDispatching 
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                  : `${getColorClass(team.color, 'bg')} text-white hover:${getColorClass(team.color, 'bg', 700)} hover:scale-105 active:scale-95 ${getColorClass(team.color, 'shadow', 200)}`
              }`}
            >
              {isDispatching ? <Zap className="animate-pulse" size={20} /> : <Zap size={20} />}
              {isDispatching ? '正在自动派单中...' : '发布新任务'}
            </button>
          </div>
        </div>

        {/* Dispatching Visualization */}
        <AnimatePresence>
          {isDispatching && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`mb-10 p-6 bg-white rounded-[32px] border ${getColorClass(team.color, 'border', 100)} shadow-sm`}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full ${getColorClass(team.color, 'bg', 50)} flex items-center justify-center ${getColorClass(team.color, 'text')}`}>
                    <Cpu size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">任务管理员正在调度</h3>
                    <p className="text-xs text-gray-400">当前阶段: {roles[dispatchStep].name}</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  {roles.map((_, i) => (
                    <div 
                      key={i} 
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        i <= dispatchStep ? `w-8 ${getColorClass(team.color, 'bg')}` : 'w-4 bg-gray-100'
                      }`} 
                    />
                  ))}
                </div>
              </div>
              
              <div className="grid grid-cols-8 gap-4 overflow-x-auto custom-scrollbar pb-2">
                {roles.map((role, i) => (
                  <div key={role.id} className="flex flex-col items-center gap-2 min-w-[60px]">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                      i === dispatchStep 
                        ? `${getColorClass(team.color, 'bg')} text-white scale-110 shadow-lg ${getColorClass(team.color, 'shadow', 200)}` 
                        : i < dispatchStep 
                          ? 'bg-emerald-50 text-emerald-500' 
                          : 'bg-gray-50 text-gray-300'
                    }`}>
                      {i < dispatchStep ? <CheckCircle2 size={24} /> : <role.icon size={24} />}
                    </div>
                    <span className={`text-[10px] font-medium transition-colors text-center ${
                      i === dispatchStep ? `${getColorClass(team.color, 'text')} font-bold` : 'text-gray-400'
                    }`}>
                      {role.name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Active Workflow Display */}
        {activeWorkflow && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`mb-10 p-6 ${getColorClass(team.color, 'bg')} text-white rounded-[32px] shadow-xl ${getColorClass(team.color, 'shadow', 200)} flex items-center justify-between`}
          >
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                <Workflow size={32} />
              </div>
              <div>
                <h3 className="text-xl font-bold">当前启用工作流: {activeWorkflow.name}</h3>
                <div className="flex items-center gap-2 mt-1 text-white/80 text-sm">
                  {activeWorkflow.steps.map((s: any, i: number) => (
                    <React.Fragment key={i}>
                      <span>{s.agentName}</span>
                      {i < activeWorkflow.steps.length - 1 && <ChevronRight size={12} />}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
            <button 
              onClick={onClearWorkflow}
              className="px-6 py-3 bg-white/20 hover:bg-white/30 rounded-xl font-bold transition-all flex items-center gap-2"
            >
              <Plus className="rotate-45" size={18} />
              停用流程
            </button>
          </motion.div>
        )}

        {/* Roles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {roles.map((role) => (
            <motion.div
              key={role.id}
              whileHover={{ y: -5 }}
              onClick={() => setActiveRole(role.id)}
              className={`p-6 rounded-[32px] bg-white border-2 transition-all cursor-pointer group ${
                activeRole === role.id ? `border-${team.color}-500 shadow-xl` : 'border-transparent hover:border-gray-100 shadow-sm'
              }`}
            >
              <div className={`w-14 h-14 rounded-2xl mb-6 flex items-center justify-center transition-colors relative ${
                activeRole === role.id ? `${getColorClass(team.color, 'bg')} text-white` : `bg-gray-50 text-gray-400 group-hover:${getColorClass(team.color, 'bg', 50)} group-hover:${getColorClass(team.color, 'text')}`
              }`}>
                <role.icon size={28} />
                <div className={`absolute -top-2 -right-2 px-2 py-0.5 bg-white border border-gray-100 rounded-full text-[10px] font-bold text-gray-500 shadow-sm group-hover:${getColorClass(team.color, 'border', 100)} group-hover:${getColorClass(team.color, 'text')} transition-colors`}>
                  {role.tag}
                </div>
                {activeAgents.some(a => a.id === role.id) && (
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white" title="已在群聊中" />
                )}
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">{role.name}</h3>
              <p className={`text-xs ${getColorClass(role.color, 'text')} font-medium mb-4`}>{role.position}</p>
              <p className="text-sm text-gray-500 line-clamp-3 leading-relaxed">
                {role.description}
              </p>
              
              <div className="mt-6 pt-6 border-t border-gray-50 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock size={14} className="text-gray-300" />
                  <span className="text-[10px] text-gray-400">7x24h 在线</span>
                </div>
                <ChevronRight size={16} className={`transition-transform ${activeRole === role.id ? `${getColorClass(team.color, 'text')} translate-x-1` : 'text-gray-300'}`} />
              </div>
            </motion.div>
          ))}
          
          {/* Add Agent Card */}
          <motion.div
            whileHover={{ y: -5 }}
            onClick={() => setIsAddAgentModalOpen(true)}
            className="p-6 rounded-[32px] bg-white border-2 border-dashed border-gray-200 hover:border-blue-400 hover:bg-blue-50/30 transition-all cursor-pointer flex flex-col items-center justify-center text-center group"
          >
            <div className="w-14 h-14 rounded-2xl bg-gray-50 text-gray-300 group-hover:bg-blue-100 group-hover:text-blue-500 flex items-center justify-center mb-4 transition-all">
              <Plus size={32} />
            </div>
            <h3 className="text-lg font-bold text-gray-400 group-hover:text-blue-600 transition-colors">添加超级员工</h3>
            <p className="text-sm text-gray-400 mt-2">扩展团队能力</p>
          </motion.div>
        </div>

        {/* Role Detail Modal (Simplified as a section below) */}
        <AnimatePresence>
          {activeRole && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="mt-10 p-10 bg-white rounded-[40px] shadow-2xl border border-gray-100 relative overflow-hidden"
            >
              <button 
                onClick={() => setActiveRole(null)}
                className="absolute top-8 right-8 w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-colors"
              >
                <Plus className="rotate-45" size={20} />
              </button>

              <div className="flex flex-col md:flex-row gap-10">
                <div className={`w-24 h-24 rounded-3xl flex items-center justify-center shrink-0 ${
                  `${getColorClass(team.color, 'bg')} text-white`
                }`}>
                  {React.createElement(roles.find(r => r.id === activeRole)!.icon, { size: 48 })}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-2">
                    <h2 className="text-3xl font-bold text-gray-800">
                      {roles.find(r => r.id === activeRole)!.name}
                    </h2>
                    <span className={`px-3 py-1 rounded-full ${getColorClass(team.color, 'bg', 50)} ${getColorClass(team.color, 'text')} text-xs font-bold`}>
                      {roles.find(r => r.id === activeRole)!.position}
                    </span>
                  </div>
                  
                  <p className="text-lg text-gray-500 mb-8 leading-relaxed">
                    {roles.find(r => r.id === activeRole)!.description}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 bg-gray-50 rounded-3xl">
                      <h4 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <Sparkles size={16} className={getColorClass(team.color, 'text')} />
                        核心产出
                      </h4>
                      <p className="text-sm text-gray-600">
                        {roles.find(r => r.id === activeRole)!.output}
                      </p>
                    </div>
                    <div className="p-6 bg-gray-50 rounded-3xl">
                      <h4 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <Zap size={16} className={getColorClass(team.color, 'text')} />
                        协同关系
                      </h4>
                      <p className="text-sm text-gray-600">
                        {activeRole === 'manager' 
                          ? '调度全团队成员，统一汇总成果' 
                          : `接受任务管理员指令，产出内容供下一环节使用`}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 mt-8">
                    <button 
                      onClick={() => onAddAgent?.(roles.find(r => r.id === activeRole))}
                      disabled={activeAgents.some(a => a.id === activeRole)}
                      className={`px-8 py-4 font-bold rounded-2xl transition-all flex items-center gap-2 shadow-lg ${
                        activeAgents.some(a => a.id === activeRole)
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          : `${getColorClass(team.color, 'bg')} text-white hover:${getColorClass(team.color, 'bg', 700)} ${getColorClass(team.color, 'shadow', 100)}`
                      }`}
                    >
                      {activeAgents.some(a => a.id === activeRole) ? <CheckCircle2 size={18} /> : <Plus size={18} />}
                      {activeAgents.some(a => a.id === activeRole) ? '已在群聊' : '拉入群聊'}
                    </button>
                    <button 
                      onClick={() => handleBuildWorkflow(roles.find(r => r.id === activeRole)!)}
                      className={`px-8 py-4 bg-white border-2 ${getColorClass(team.color, 'border')} ${getColorClass(team.color, 'text')} font-bold rounded-2xl hover:${getColorClass(team.color, 'bg', 50)} transition-all flex items-center gap-2`}
                    >
                      <Workflow size={18} />
                      分工建流程
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
