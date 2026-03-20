import React from 'react';
import { ChatView } from './ChatView';
import { ChatInput } from './ChatInput';
import { Message, AttachedFile } from '../types';

interface ChatTabProps {
  messages: Message[];
  isChatting: boolean;
  featureCards: any[];
  startScreenScan: () => void;
  simulateAutomation: (taskName: string) => void;
  inputValue: string;
  setInputValue: (value: string) => void;
  attachedFile: AttachedFile | null;
  setAttachedFile: (file: AttachedFile | null) => void;
  handleSend: () => void;
  triggerFileInput: () => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  getFileSuggestions: () => { icon: React.ReactNode; label: string }[];
  handleSuggestionClick: (label: string) => void;
}

export const ChatTab: React.FC<ChatTabProps> = ({
  messages,
  isChatting,
  featureCards,
  startScreenScan,
  simulateAutomation,
  inputValue,
  setInputValue,
  attachedFile,
  setAttachedFile,
  handleSend,
  triggerFileInput,
  fileInputRef,
  handleFileChange,
  getFileSuggestions,
  handleSuggestionClick
}) => {
  return (
    <div className="flex-1 flex flex-col min-w-0 bg-white relative h-full overflow-hidden">
      <ChatView 
        messages={messages} 
        isChatting={isChatting}
        featureCards={featureCards}
        onStartScreenScan={startScreenScan}
        onSimulateAutomation={simulateAutomation}
      />
      <ChatInput 
        inputValue={inputValue}
        setInputValue={setInputValue}
        attachedFile={attachedFile}
        setAttachedFile={setAttachedFile}
        onSend={handleSend}
        onStartScreenScan={startScreenScan}
        onTriggerFileInput={triggerFileInput}
        fileInputRef={fileInputRef}
        handleFileChange={handleFileChange}
        getFileSuggestions={getFileSuggestions}
        handleSuggestionClick={handleSuggestionClick}
      />
    </div>
  );
};
