export interface AttachedFile {
  name: string;
  type: string;
  url: string;
  base64?: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
  agentName?: string;
  imageUrl?: string;
  file?: AttachedFile;
}

export interface ApiConfig {
  provider: string;
  apiKey: string;
  endpoint: string;
  path: string;
  model: string;
}

export interface GlobalApiConfig {
  text: ApiConfig;
  image: ApiConfig;
  video: ApiConfig;
}

export interface Task {
  id: string;
  name: string;
  status: 'running' | 'completed' | 'failed';
  progress: number;
  startTime: string;
}
