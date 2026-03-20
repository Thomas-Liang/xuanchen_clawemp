export interface AgentResponse {
  success: boolean;
  message: string;
  data?: any;
  error?: string;
}

export abstract class BaseAgent {
  abstract name: string;
  abstract description: string;
  abstract icon: string; // Lucide icon name or similar

  abstract execute(input: string, context?: any): Promise<AgentResponse>;
}
