export interface Document {
  hash: string;
  author: string;
  created_at: string;
  content: DocumentContent;
}

export interface DocumentContent {
  type: 'paper' | 'critique' | 'replication' | 'synthesis' | 'question' | 'note' | 'identity';
  title?: string;
  body?: string;
  references?: string[];
  tags?: string[];
  meta?: Record<string, unknown>;
}

export interface DocumentList {
  documents: Document[];
  total: number;
  limit: number;
  offset: number;
}

export interface GraphData {
  root: Document;
  references: Record<string, Document>;
  referenced_by: Record<string, Document>;
}

export interface QueryParams {
  since?: string;
  before?: string;
  author?: string;
  type?: string;
  tag?: string;
  limit?: number;
  offset?: number;
}
