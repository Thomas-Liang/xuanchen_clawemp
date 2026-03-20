import React from 'react';
import { TaskMonitor } from './TaskMonitor';

interface TaskMonitorTabProps {
  tasks: any[];
}

export const TaskMonitorTab: React.FC<TaskMonitorTabProps> = ({ tasks }) => {
  return (
    <div className="flex-1 bg-gray-50 h-full overflow-y-auto p-8 custom-scrollbar">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">任务监控中心</h2>
            <p className="text-gray-500">实时追踪 AI 自动化任务的进度与状态</p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 text-green-600 rounded-lg border border-green-100">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-wider">系统正常</span>
          </div>
        </div>
        <TaskMonitor tasks={tasks} />
      </div>
    </div>
  );
};
