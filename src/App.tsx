import React, { useState, useRef, useEffect, useCallback } from 'react';
import { 
  Sparkles, 
  Search, 
  ImageIcon, 
  Video, 
  FileText, 
  FileCode, 
  Smartphone, 
  PlayCircle,
  MessageSquare,
  Camera,
  Monitor,
  Globe,
  Send,
  Layers,
  Zap,
  User,
  Settings,
  LogOut,
  MessageCircle,
  Workflow,
  X,
  Paperclip,
  Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";
import { AgentManager } from './agents/AgentManager';
import { BaseAgent } from './agents/BaseAgent';

import { ContentTeam } from './components/ContentTeam';
import { ApiConfigModal } from './components/ApiConfigModal';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { ChatTab } from './components/ChatTab';
import { TeamTab } from './components/TeamTab';
import { StudioTab } from './components/StudioTab';
import { WebStudioTab } from './components/WebStudioTab';
import { CreativeStudioTab } from './components/CreativeStudioTab';
import { TaskMonitorTab } from './components/TaskMonitorTab';
import { AttachedFile, Message, GlobalApiConfig, Task } from './types';
import { FEATURE_CARDS, getFileSuggestions } from './constants';

import { ALL_ROLES, AgentRole } from './data/agents';
import { INITIAL_TEAMS, Team } from './data/teams';

export default function App() {
  const agentManager = AgentManager.getInstance();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isChatting, setIsChatting] = useState(false);
  const [activeTab, setActiveTab] = useState<'chat' | 'team' | 'creative' | 'web' | 'tasks'>('chat');
  const [sidebarTab, setSidebarTab] = useState<'instant' | 'scheduled'>('instant');
  const [currentAction, setCurrentAction] = useState<string | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [installedSkills, setInstalledSkills] = useState<string[]>(['vision']);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [attachedFile, setAttachedFile] = useState<AttachedFile | null>(null);
  const [activeAgents, setActiveAgents] = useState<any[]>([]);
  const [activeWorkflow, setActiveWorkflow] = useState<any | null>(null);
  const [isApiModalOpen, setIsApiModalOpen] = useState(false);
  const [activeApiType, setActiveApiType] = useState<'text' | 'image' | 'video'>('video');

  // New state for custom teams and agents
  const [allAgents, setAllAgents] = useState<AgentRole[]>(ALL_ROLES);
  const [teams, setTeams] = useState<Team[]>(INITIAL_TEAMS);
  const [activeTeamId, setActiveTeamId] = useState<string>(INITIAL_TEAMS[0].id);

  const handleCreateTeam = (newTeam: Team) => {
    setTeams([...teams, newTeam]);
    setActiveTeamId(newTeam.id);
  };

  const handleCreateAgent = (newAgent: AgentRole) => {
    setAllAgents([...allAgents, newAgent]);
  };

  const handleUpdateTeam = (updatedTeam: Team) => {
    setTeams(teams.map(t => t.id === updatedTeam.id ? updatedTeam : t));
  };
  
  // Website Studio State
  const [webFiles, setWebFiles] = useState<{name: string, content: string, language: string}[]>([
    { name: 'index.html', language: 'html', content: `<!DOCTYPE html>
<html lang="zh">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <title>我的新网站</title>
</head>
<body class="bg-gray-50 min-h-screen flex flex-col items-center justify-center p-6">
    <div class="max-w-md w-full bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        <div class="h-48 bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-6xl">
            🚀
        </div>
        <div class="p-8 text-center">
            <h1 class="text-2xl font-bold text-gray-800 mb-2">欢迎来到 逻Claw 网站工作室</h1>
            <p class="text-gray-500 mb-6">在这里，你可以通过 AI 快速构建你的网页原型。</p>
            <button class="w-full py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">
                开始探索
            </button>
        </div>
    </div>
</body>
</html>` }
  ]);
  const [activeWebFile, setActiveWebFile] = useState(0);
  const [previewKey, setPreviewKey] = useState(0);
  const [isGeneratingWeb, setIsGeneratingWeb] = useState(false);
  const [webError, setWebError] = useState<string | null>(null);
  const [webStudioFile, setWebStudioFile] = useState<AttachedFile | null>(null);

  const webCode = webFiles[activeWebFile]?.content || "";
  const setWebCode = (newContent: string) => {
    setWebFiles(prev => prev.map((f, i) => i === activeWebFile ? { ...f, content: newContent } : f));
  };
  
  const [apiConfigs, setApiConfigs] = useState<GlobalApiConfig>(() => {
    const saved = localStorage.getItem('luoclaw_api_configs');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Basic validation to ensure we don't load broken configs
        if (parsed.text && parsed.text.endpoint) return parsed;
      } catch (e) {
        console.error("Failed to parse saved API configs", e);
      }
    }
    return {
      text: {
        provider: '第三方 API 接口 (OpenAI/Google 兼容)',
        apiKey: '',
        endpoint: 'https://generativelanguage.googleapis.com',
        path: '/v1beta/models/gemini-3.1-pro-preview:generateContent',
        model: 'gemini-3.1-pro-preview'
      },
      image: {
        provider: '第三方 API 接口 (OpenAI/Google 兼容)',
        apiKey: '',
        endpoint: 'https://generativelanguage.googleapis.com',
        path: '/v1beta/models/gemini-3.1-flash-image-preview:generateContent',
        model: 'gemini-3.1-flash-image-preview'
      },
      video: {
        provider: '第三方 API 接口 (OpenAI/Google 兼容)',
        apiKey: '',
        endpoint: 'https://generativelanguage.googleapis.com',
        path: '/v1beta/models/veo-3.1-fast-generate-preview:generateVideos',
        model: 'veo-3.1-fast-generate-preview'
      }
    };
  });

  const resetApiConfigs = () => {
    const defaultConfig = {
      text: {
        provider: '第三方 API 接口 (OpenAI/Google 兼容)',
        apiKey: '',
        endpoint: 'https://generativelanguage.googleapis.com',
        path: '/v1beta/models/gemini-3.1-pro-preview:generateContent',
        model: 'gemini-3.1-pro-preview'
      },
      image: {
        provider: '第三方 API 接口 (OpenAI/Google 兼容)',
        apiKey: '',
        endpoint: 'https://generativelanguage.googleapis.com',
        path: '/v1beta/models/gemini-3.1-flash-image-preview:generateContent',
        model: 'gemini-3.1-flash-image-preview'
      },
      video: {
        provider: '第三方 API 接口 (OpenAI/Google 兼容)',
        apiKey: '',
        endpoint: 'https://generativelanguage.googleapis.com',
        path: '/v1beta/models/veo-3.1-fast-generate-preview:generateVideos',
        model: 'veo-3.1-fast-generate-preview'
      }
    };
    setTempConfigs(defaultConfig);
  };

  const [tempConfigs, setTempConfigs] = useState<GlobalApiConfig>(apiConfigs);

  useEffect(() => {
    if (isApiModalOpen) {
      setTempConfigs(apiConfigs);
    }
  }, [isApiModalOpen, apiConfigs]);

  const saveApiConfigs = () => {
    setApiConfigs(tempConfigs);
    localStorage.setItem('luoclaw_api_configs', JSON.stringify(tempConfigs));
    setIsApiModalOpen(false);
  };
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      setAttachedFile({
        name: file.name,
        type: file.type,
        url: URL.createObjectURL(file),
        base64: base64
      });
    };
    reader.readAsDataURL(file);
  };

  const handleWebGenerate = async (prompt: string, isFixing = false) => {
    if (!prompt.trim() && !webStudioFile) return;
    setIsGeneratingWeb(true);
    setCurrentAction(isFixing ? "AI 正在修复代码错误..." : (webStudioFile ? "AI 正在识别视觉稿并生成代码..." : "AI 正在编写网页代码..."));
    setWebError(null);
    
    try {
      const projectContext = webFiles.map(f => `文件: ${f.name}\n内容:\n${f.content}`).join('\n\n---\n\n');
      const systemInstruction = `你是一个专业的网页开发专家。你正在处理一个多文件项目。
当前项目结构如下：
${projectContext}

要求：
1. 根据用户的要求编写或修改代码。
2. 使用 Tailwind CSS (通过 CDN 加载: https://cdn.tailwindcss.com) 进行样式设计。
3. 如果是修改现有文件，请输出该文件的完整新内容。
4. 只输出代码，不要有任何解释文字。
5. 确保代码可以直接在浏览器中运行。
6. 如果用户提供了视觉稿（图片），请精准还原其布局、颜色和风格。
7. 如果是修复错误，请分析错误原因并提供修正后的完整代码。
8. 你目前正在编辑的文件是: ${webFiles[activeWebFile].name}`;

      const parts: any[] = [{ text: prompt || "根据这张视觉稿生成网页代码" }];
      
      if (webStudioFile && webStudioFile.type.startsWith('image/')) {
        parts.push({
          inlineData: {
            mimeType: webStudioFile.type,
            data: webStudioFile.base64?.split(',')[1]
          }
        });
      }

      const payload = {
        contents: [{ parts }],
        config: { systemInstruction }
      };

      const result = await callApi('text', payload);
      const code = result.candidates?.[0]?.content?.parts?.[0]?.text || "";
      
      // Clean up markdown code blocks if present
      const cleanedCode = code.replace(/```html\n?|```\n?/g, '').replace(/```javascript\n?|```\n?/g, '').replace(/```css\n?|```\n?/g, '').trim();
      
      if (cleanedCode) {
        setWebCode(cleanedCode);
        setPreviewKey(prev => prev + 1);
        if (!isFixing) setWebStudioFile(null); // Clear file after successful generation
      }
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'assistant', content: `❌ 网页生成失败: ${err instanceof Error ? err.message : "未知错误"}` }]);
    } finally {
      setIsGeneratingWeb(false);
      setCurrentAction(null);
    }
  };

  // Listen for errors from iframe
  useEffect(() => {
    const handleIframeError = (event: MessageEvent) => {
      if (event.data && event.data.type === 'iframe-error') {
        setWebError(event.data.message);
      }
    };
    window.addEventListener('message', handleIframeError);
    return () => window.removeEventListener('message', handleIframeError);
  }, []);

  // Inject error reporting script into webCode
  const getInjectedWebCode = () => {
    const errorScript = `
      <script>
        window.onerror = function(message, source, lineno, colno, error) {
          window.parent.postMessage({
            type: 'iframe-error',
            message: message + ' (Line: ' + lineno + ')'
          }, '*');
          return false;
        };
        // Catch unhandled promise rejections
        window.onunhandledrejection = function(event) {
          window.parent.postMessage({
            type: 'iframe-error',
            message: 'Unhandled Promise Rejection: ' + event.reason
          }, '*');
        };
      </script>
    `;
    if (webCode.includes('</head>')) {
      return webCode.replace('</head>', `${errorScript}</head>`);
    }
    return errorScript + webCode;
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, currentAction]);

  const simulateAutomation = async (taskName: string) => {
    const taskId = Math.random().toString(36).substr(2, 9);
    const newTask: Task = {
      id: taskId,
      name: taskName,
      status: 'running',
      progress: 0,
      startTime: new Date().toLocaleTimeString()
    };
    
    setTasks(prev => [newTask, ...prev]);
    setActiveTab('monitor');

    const steps = [
      "正在分析屏幕布局...",
      "识别目标应用程序...",
      "定位输入框和按钮...",
      "正在执行数据提取...",
      "正在生成汇总报告...",
      "任务执行完成"
    ];

    for (let i = 0; i < steps.length; i++) {
      setCurrentAction(steps[i]);
      setTasks(prev => prev.map(t => t.id === taskId ? { ...t, progress: Math.round(((i + 1) / steps.length) * 100) } : t));
      await new Promise(resolve => setTimeout(resolve, 1500));
    }

    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: 'completed', progress: 100 } : t));
    setCurrentAction(null);
    setMessages(prev => [...prev, { role: 'assistant', content: `✅ 任务 "${taskName}" 已成功完成。数据已整理并保存。` }]);
  };

  const callApi = async (type: 'text' | 'image' | 'video', payload: any) => {
    const config = apiConfigs[type];
    
    // Ensure endpoint is absolute or correctly prefixed
    let endpoint = config.endpoint.trim();
    if (!endpoint || endpoint === '/' || endpoint === window.location.origin) {
      // If endpoint is empty or pointing to current origin, fallback to default Google API
      endpoint = 'https://generativelanguage.googleapis.com';
    }
    
    // If it doesn't start with http, assume it's a domain name
    if (!endpoint.startsWith('http') && !endpoint.startsWith('/')) {
      endpoint = `https://${endpoint}`;
    }

    // Normalize slashes between endpoint and path
    const cleanEndpoint = endpoint.endsWith('/') ? endpoint.slice(0, -1) : endpoint;
    const cleanPath = config.path.startsWith('/') ? config.path : `/${config.path}`;
    const url = `${cleanEndpoint}${cleanPath}`;
    
    console.log(`[API Request] Calling ${type} API: ${url}`);
    
    // Handle Google Generative Language API format
    const isGoogle = cleanEndpoint.includes('generativelanguage.googleapis.com');
    
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (!config.apiKey && !isGoogle) {
       // If not Google and no API key, it might still work if it's a local proxy, but usually it's an error
    }

    if (isGoogle) {
      headers['x-goog-api-key'] = config.apiKey || process.env.GEMINI_API_KEY || '';
    } else if (config.apiKey) {
      headers['Authorization'] = `Bearer ${config.apiKey}`;
    }

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers,
        body: JSON.stringify(payload)
      });

      const contentType = response.headers.get('content-type');
      const isJson = contentType && contentType.includes('application/json');

      if (!response.ok) {
        let errorMessage = `API Error: ${response.status} ${response.statusText}`;
        if (isJson) {
          const errorData = await response.json().catch(() => ({}));
          errorMessage = errorData.error?.message || errorData.message || errorMessage;
        } else {
          const text = await response.text().catch(() => "");
          if (text.includes('<!DOCTYPE html>') || text.includes('<html')) {
            errorMessage = `接口返回了 HTML 页面而非 JSON 数据。请检查 API 终端地址是否正确。 (Status: ${response.status})`;
          } else if (text) {
            errorMessage = `API Error (${response.status}): ${text.substring(0, 100)}`;
          }
        }
        throw new Error(errorMessage);
      }

      if (!isJson) {
        const text = await response.text().catch(() => "");
        if (text.includes('<!DOCTYPE html>') || text.includes('<html')) {
          throw new Error(`接口返回了 HTML 页面而非 JSON 数据。请检查 API 终端地址是否正确。`);
        }
        throw new Error(`接口返回了非 JSON 格式数据: ${text.substring(0, 100)}`);
      }

      return response.json();
    } catch (err) {
      if (err instanceof TypeError && err.message === 'Failed to fetch') {
        throw new Error("网络请求失败。请检查您的网络连接或 API 终端地址是否允许跨域访问 (CORS)。");
      }
      throw err;
    }
  };

  const startScreenScan = async () => {
    try {
      setCurrentAction("正在请求屏幕捕捉权限...");
      const stream = await navigator.mediaDevices.getDisplayMedia({ video: true });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
        
        setCurrentAction("正在扫描屏幕内容...");
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const canvas = document.createElement('canvas');
        canvas.width = videoRef.current.videoWidth;
        canvas.height = videoRef.current.videoHeight;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(videoRef.current, 0, 0);
        
        const base64Image = canvas.toDataURL('image/png');
        setCapturedImage(base64Image);
        
        // Stop stream
        stream.getTracks().forEach(track => track.stop());
        
        setCurrentAction("AI 正在分析视觉数据...");
        
        // Call API (using image config)
        const payload = {
          contents: [{
            parts: [
              { text: "你是一个桌面助手。分析这张屏幕截图，告诉我当前用户正在做什么，并建议 3 个我可以帮他自动化的任务。" },
              { inlineData: { data: base64Image.split(',')[1], mimeType: "image/png" } }
            ]
          }]
        };

        const result = await callApi('image', payload);
        const textResponse = result.candidates?.[0]?.content?.parts?.[0]?.text || "分析失败";
        
        setMessages(prev => [...prev, { role: 'assistant', content: textResponse }]);
        setIsChatting(true);
        setCurrentAction(null);
      }
    } catch (err) {
      console.error(err);
      setCurrentAction(null);
      setMessages(prev => [...prev, { role: 'assistant', content: `❌ 屏幕感知启动失败: ${err instanceof Error ? err.message : "未知错误"}` }]);
    }
  };

  const handleSend = async () => {
    if (!inputValue.trim() && !attachedFile) return;

    const userMsg = inputValue;
    const currentFile = attachedFile;
    setMessages(prev => [...prev, { role: 'user', content: userMsg, file: currentFile || undefined }]);
    setInputValue('');
    setAttachedFile(null);
    setIsChatting(true);
    setActiveTab('chat');

    const agent = agentManager.findAgentByInput(userMsg);
    
    if (activeWorkflow) {
      // Workflow execution mode
      setCurrentAction(`正在执行工作流: ${activeWorkflow.name}...`);
      try {
        let currentContext = userMsg;
        for (let i = 0; i < activeWorkflow.steps.length; i++) {
          const step = activeWorkflow.steps[i];
          setCurrentAction(`步骤 ${i + 1}/${activeWorkflow.steps.length}: ${step.agentName} 正在处理...`);
          
          // Simulate processing
          await new Promise(resolve => setTimeout(resolve, 1800));
          
          const stepResult = `[${step.agentName} 执行结果]\n\n任务：${step.task}\n\n执行详情：已根据当前上下文完成了专业处理。产出已就绪并同步至流程下一阶段。`;
          
          setMessages(prev => [...prev, { 
            role: 'assistant', 
            content: stepResult,
            agentName: step.agentName
          }]);
          currentContext = stepResult;
        }
        
        setCurrentAction("工作流执行完毕...");
        await new Promise(resolve => setTimeout(resolve, 1200));
        setMessages(prev => [...prev, { 
          role: 'assistant', 
          content: `✨ 工作流 "${activeWorkflow.name}" 执行成功！\n\n所有步骤已按计划由相应超级员工协同完成。最终成果已汇总。`,
          agentName: "系统"
        }]);
      } catch (err) {
        console.error(err);
      } finally {
        setCurrentAction(null);
      }
      return;
    }

    if (activeAgents.length > 0) {
      // Multi-agent collaboration mode
      setCurrentAction("超级员工团队正在协作...");
      try {
        let currentContext = userMsg;
        // Simulate each active agent contributing
        for (const agent of activeAgents) {
          setCurrentAction(`${agent.name} 正在处理...`);
          await new Promise(resolve => setTimeout(resolve, 1500));
          
          const agentResponse = `[${agent.name} 协作响应]\n\n作为${agent.position}，我已针对当前任务进行了专业处理。我的产出已准备好供团队其他成员参考。`;
          
          setMessages(prev => [...prev, { 
            role: 'assistant', 
            content: agentResponse,
            agentName: agent.name
          }]);
          currentContext = agentResponse;
        }
        
        // Final summary
        setCurrentAction("正在汇总团队成果...");
        await new Promise(resolve => setTimeout(resolve, 1500));
        setMessages(prev => [...prev, { 
          role: 'assistant', 
          content: `✅ 超级员工团队协作完成！\n\n参与成员：${activeAgents.map(a => a.name).join(', ')}\n\n任务 "${userMsg}" 的各项工作已由各专业 Agent 协同处理完毕。`,
          agentName: "任务管理员"
        }]);
      } catch (err) {
        console.error(err);
      } finally {
        setCurrentAction(null);
      }
      return;
    }

    if (agent) {
      setCurrentAction(`${agent.name} 正在执行...`);
      try {
        const response = await agent.execute(userMsg);
        if (response.success) {
          const assistantMsg: any = { role: 'assistant', content: response.message };
          
          if (response.data?.imageUrl) {
            assistantMsg.imageUrl = response.data.imageUrl;
          }
          
          setMessages(prev => [...prev, assistantMsg]);

          if (response.data?.steps || response.data?.actions || response.data?.analysis || response.data?.schedule || response.data?.workflow) {
            // Simulate automation steps if applicable
            const steps = response.data.steps || response.data.actions || response.data.analysis || response.data.schedule || response.data.workflow;
            for (const step of steps) {
              setCurrentAction(step);
              await new Promise(resolve => setTimeout(resolve, 800));
            }
          }
        } else {
          setMessages(prev => [...prev, { role: 'assistant', content: `❌ ${agent.name} 执行失败: ${response.error || response.message}` }]);
        }
      } catch (err) {
        console.error(err);
        setMessages(prev => [...prev, { role: 'assistant', content: `抱歉，我遇到了一些问题: ${err instanceof Error ? err.message : "请稍后再试"}` }]);
      } finally {
        setCurrentAction(null);
      }
    } else {
      setCurrentAction("逻Claw 正在思考...");
      try {
        const parts: any[] = [{ text: userMsg || "分析这个文件" }];
        
        if (currentFile && currentFile.type.startsWith('image/')) {
          parts.push({
            inlineData: {
              mimeType: currentFile.type,
              data: currentFile.base64?.split(',')[1]
            }
          });
        }
        
        const payload = {
          contents: [{ parts }]
        };
        const result = await callApi('text', payload);
        const textResponse = result.candidates?.[0]?.content?.parts?.[0]?.text || "抱歉，我无法回答这个问题。";
        setMessages(prev => [...prev, { role: 'assistant', content: textResponse }]);
      } catch (err) {
        console.error(err);
        setMessages(prev => [...prev, { role: 'assistant', content: `抱歉，我遇到了一些问题: ${err instanceof Error ? err.message : "请稍后再试"}` }]);
      } finally {
        setCurrentAction(null);
      }
    }
  };

  const handleSuggestionClick = (label: string) => {
    setInputValue(`请帮我进行${label}：`);
    // Optionally auto-send or just focus
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'chat':
        return (
          <ChatTab 
            messages={messages}
            isChatting={isChatting}
            featureCards={FEATURE_CARDS}
            startScreenScan={startScreenScan}
            simulateAutomation={simulateAutomation}
            inputValue={inputValue}
            setInputValue={setInputValue}
            attachedFile={attachedFile}
            setAttachedFile={setAttachedFile}
            handleSend={handleSend}
            triggerFileInput={triggerFileInput}
            fileInputRef={fileInputRef}
            handleFileChange={handleFileChange}
            getFileSuggestions={() => getFileSuggestions(attachedFile)}
            handleSuggestionClick={handleSuggestionClick}
          />
        );
      case 'team':
        return (
          <TeamTab 
            activeAgents={activeAgents}
            activeWorkflow={activeWorkflow}
            allAgents={allAgents}
            teams={teams}
            activeTeamId={activeTeamId}
            setActiveTeamId={setActiveTeamId}
            onCreateTeam={handleCreateTeam}
            onCreateAgent={handleCreateAgent}
            onUpdateTeam={handleUpdateTeam}
            onAddAgent={(agent: any) => {
              if (!activeAgents.find(a => a.id === agent.id)) {
                setActiveAgents(prev => [...prev, agent]);
                setMessages(prev => [...prev, { 
                  role: 'assistant', 
                  content: `👋 你好！我是 ${agent.name}，我已经加入群聊。${agent.position}。`,
                  agentName: agent.name
                }]);
                setActiveTab('chat');
                setIsChatting(true);
              }
            }}
            onAddWorkflow={(workflow: any) => {
              setActiveWorkflow(workflow);
              setMessages(prev => [...prev, { 
                role: 'assistant', 
                content: `🚀 工作流 "${workflow.name}" 已启用！\n\n包含步骤：\n${workflow.steps.map((s: any, i: number) => `${i+1}. ${s.agentName}: ${s.task}`).join('\n')}\n\n现在您可以发送指令，团队将按此流程协同执行。`,
                agentName: "系统"
              }]);
              setActiveTab('chat');
              setIsChatting(true);
            }}
            onClearWorkflow={() => setActiveWorkflow(null)}
          />
        );
      case 'studio':
        return (
          <StudioTab 
            agentManager={agentManager}
            installedSkills={installedSkills}
            setInstalledSkills={setInstalledSkills}
          />
        );
      case 'web-studio':
        return (
          <WebStudioTab 
            webFiles={webFiles}
            activeWebFile={activeWebFile}
            setActiveWebFile={setActiveWebFile}
            setWebFiles={setWebFiles}
            webCode={webCode}
            setWebCode={setWebCode}
            previewKey={previewKey}
            setPreviewKey={setPreviewKey}
            isGeneratingWeb={isGeneratingWeb}
            webError={webError}
            setWebError={setWebError}
            webStudioFile={webStudioFile}
            setWebStudioFile={setWebStudioFile}
            handleWebGenerate={handleWebGenerate}
            getInjectedWebCode={getInjectedWebCode}
          />
        );
      case 'creative':
        return (
          <CreativeStudioTab 
            onAddMessage={(msg: any) => setMessages(prev => [...prev, msg])}
            onAddTask={(task: any) => setTasks(prev => [task, ...prev])}
            onUpdateTask={(id: string, updates: any) => setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t))}
          />
        );
      case 'tasks':
        return <TaskMonitorTab tasks={tasks} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen w-full bg-[#F5F7F9] overflow-hidden text-sm">
      <Sidebar 
        sidebarTab={sidebarTab}
        setSidebarTab={setSidebarTab}
        onOpenApiConfig={() => setIsApiModalOpen(true)}
      />

      <ApiConfigModal 
        isOpen={isApiModalOpen}
        onClose={() => setIsApiModalOpen(false)}
        activeApiType={activeApiType}
        setActiveApiType={setActiveApiType}
        tempConfigs={tempConfigs}
        setTempConfigs={setTempConfigs}
        onSave={saveApiConfigs}
        onReset={resetApiConfigs}
      />

      <main className="flex-1 flex flex-col relative bg-white">
        <Header 
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          activeWorkflow={activeWorkflow}
          setActiveWorkflow={setActiveWorkflow}
          activeAgents={activeAgents}
          setActiveAgents={setActiveAgents}
        />

        {renderContent()}
      </main>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #E5E7EB;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #D1D5DB;
        }
      `}</style>
    </div>
  );
}
