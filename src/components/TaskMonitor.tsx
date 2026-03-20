import React from 'react';
import { Activity } from 'lucide-react';
import { motion } from 'motion/react';
import { Task } from '../types';

interface TaskMonitorProps {
  tasks: Task[];
}

export const TaskMonitor: React.FC<TaskMonitorProps> = ({ tasks }) => {
  return (
    <div className="flex-1 overflow-y-auto p-8 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-8">实时监控</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.map(task => (
            <div key={task.id} className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    task.status === 'running' ? 'bg-blue-50 text-blue-600' : 
                    task.status === 'completed' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                  }`}>
                    <Activity size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">{task.name}</h4>
                    <span className="text-[10px] text-gray-400 uppercase tracking-wider">{task.startTime}</span>
                  </div>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                  task.status === 'running' ? 'bg-blue-50 text-blue-600' : 
                  task.status === 'completed' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                }`}>
                  {task.status.toUpperCase()}
                </span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">进度</span>
                  <span className="font-bold text-gray-800">{task.progress}%</span>
                </div>
                <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${task.progress}%` }}
                    className={`h-full ${task.status === 'failed' ? 'bg-red-500' : 'bg-blue-600'}`}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
