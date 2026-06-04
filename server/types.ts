/**
 * Tipos e Interfaces para ZEPS
 * Aplicação moderna e type-safe
 */

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  bio: string;
  accountType: 'cliente' | 'empresarial';
  phone?: string;
  photoUrl?: string;
  verified?: boolean;
  publicKey?: string;
  privateKey?: string;
  createdAt?: string;
  lastSeen?: string;
  status?: 'online' | 'offline' | 'away';
}

export interface Message {
  id: string;
  senderId: string;
  recipientId: string;
  content: string;
  encryptedContent?: string;
  type: 'text' | 'image' | 'video' | 'audio' | 'file';
  timestamp: Date;
  status: 'sending' | 'sent' | 'delivered' | 'read';
  hmac?: string;
  reactions?: MessageReaction[];
}

export interface MessageReaction {
  userId: string;
  emoji: string;
  timestamp: Date;
}

export interface Chat {
  id: string;
  participants: string[];
  name?: string;
  avatar?: string;
  isGroup: boolean;
  messages: Message[];
  lastMessage?: Message;
  updatedAt: Date;
}

export interface Call {
  id: string;
  callerId: string;
  recipientId: string;
  type: 'audio' | 'video';
  status: 'ringing' | 'ongoing' | 'ended' | 'missed';
  startTime?: Date;
  endTime?: Date;
  duration?: number;
}

export interface UserStatus {
  userId: string;
  status: 'online' | 'offline' | 'away';
  lastSeen: Date;
  typing?: boolean;
}

export interface EncryptionKey {
  userId: string;
  publicKey: string;
  privateKey: string;
  createdAt: Date;
  expiresAt?: Date;
}

export interface CacheEntry {
  key: string;
  value: any;
  expiresAt: Date;
  ttl: number; // Time to live in milliseconds
}

export interface ServerConfig {
  port: number;
  env: 'development' | 'production';
  corsOrigin: string;
  encryptionKey: string;
  redisUrl?: string;
  maxConnections: number;
  messageQueueSize: number;
}

export interface WebSocketEvent {
  type: string;
  payload: any;
  timestamp: Date;
  userId: string;
}
