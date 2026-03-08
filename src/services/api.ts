const API_BASE = process.env.NODE_ENV === 'production' 
  ? 'https://your-app.vercel.app/api'  // Replace with your Vercel URL
  : 'http://localhost:3000/api';

export interface Agent {
  id: string;
  status: string;
  balance: number;
  actions: number;
  successfulActions: number;
  failedActions: number;
  successRate: number;
  lastActivity: string;
  address: string;
  history: Array<{
    timestamp: string;
    decision: any;
    result?: any;
    error?: string;
  }>;
}

export interface ApiResponse {
  success: boolean;
  agents?: Agent[];
  message?: string;
  timestamp?: string;
  error?: string;
}

export async function fetchAgents(): Promise<Agent[]> {
  const response = await fetch(`${API_BASE}/agents`);
  const data = await response.json();
  return data.agents || [];
}

export async function createAgent(agentId: string, amount: number = 0.1): Promise<ApiResponse> {
  const response = await fetch(`${API_BASE}/agents`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ command: 'create-agent', agentId, amount })
  });
  return response.json();
}

export async function runCycle(): Promise<ApiResponse> {
  const response = await fetch(`${API_BASE}/agents`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ command: 'run-cycle' })
  });
  return response.json();
}

export async function runMultipleCycles(cycles: number = 3): Promise<ApiResponse> {
  const response = await fetch(`${API_BASE}/agents`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ command: 'run-multiple-cycles', amount: cycles })
  });
  return response.json();
}

export async function stopAgent(agentId: string): Promise<ApiResponse> {
  const response = await fetch(`${API_BASE}/agents`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ command: 'stop-agent', agentId })
  });
  return response.json();
}

export async function fundAgent(agentId: string, amount: number): Promise<ApiResponse> {
  const response = await fetch(`${API_BASE}/agents`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ command: 'fund-agent', agentId, amount })
  });
  return response.json();
}

export async function getStatus(): Promise<any> {
  const response = await fetch(`${API_BASE}/status`);
  return response.json();
}