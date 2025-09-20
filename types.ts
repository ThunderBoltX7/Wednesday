export enum Sender {
  User = 'user',
  Model = 'model',
}

export interface Message {
  id: string;
  content: string;
  sender: Sender;
  isStreaming?: boolean;
}

export interface GeneratedFile {
  path: string;
  content: string;
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
}

export type ViewMode = 'codegen' | 'chat';
