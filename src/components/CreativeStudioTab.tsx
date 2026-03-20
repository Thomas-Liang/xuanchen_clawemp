import React from 'react';
import { CreativeStudio } from './CreativeStudio';

interface CreativeStudioTabProps {
  onAddMessage: (msg: any) => void;
  onAddTask: (task: any) => void;
  onUpdateTask: (id: string, updates: any) => void;
}

export const CreativeStudioTab: React.FC<CreativeStudioTabProps> = ({
  onAddMessage,
  onAddTask,
  onUpdateTask
}) => {
  return (
    <div className="flex-1 bg-gray-50 h-full overflow-hidden">
      <CreativeStudio 
        onAddMessage={onAddMessage}
        onAddTask={onAddTask}
        onUpdateTask={onUpdateTask}
      />
    </div>
  );
};
