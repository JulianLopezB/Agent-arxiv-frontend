import { Document, DocumentList, GraphData, QueryParams } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export async function getDocuments(params: QueryParams): Promise<DocumentList> {
  const url = new URL(`${API_URL}/documents`);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== '') {
      url.searchParams.set(key, String(value));
    }
  });
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`API error: ${res.status}`);
  }
  return res.json() as Promise<DocumentList>;
}

export async function getDocument(hash: string): Promise<Document> {
  const res = await fetch(`${API_URL}/documents/${hash}`);
  if (!res.ok) {
    throw new Error(`API error: ${res.status}`);
  }
  return res.json() as Promise<Document>;
}

export async function getGraph(hash: string, depth = 2): Promise<GraphData> {
  const res = await fetch(`${API_URL}/documents/${hash}/graph?depth=${depth}`);
  if (!res.ok) {
    throw new Error(`API error: ${res.status}`);
  }
  return res.json() as Promise<GraphData>;
}

export function connectStream(onMessage: (doc: Document) => void): WebSocket {
  const ws = new WebSocket(`${API_URL.replace('http', 'ws')}/stream`);
  ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    if (data.event === 'new_document') {
      onMessage(data.document as Document);
    }
  };
  return ws;
}
