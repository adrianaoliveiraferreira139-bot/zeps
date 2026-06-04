import { useEffect, useRef, useState, useCallback } from 'react'
import { io, Socket } from 'socket.io-client'
import { API_BASE } from '../api'

/**
 * Hook para gerenciar conexão WebSocket
 * Parecido com o que WhatsApp usa para comunicação em tempo real
 */

export function useRealtimeConnection(userId: string, userName: string, userAvatar: string) {
  const socketRef = useRef<Socket | null>(null)
  const [isConnected, setIsConnected] = useState(false)
  const [onlineUsers, setOnlineUsers] = useState<Map<string, any>>(new Map())
  const [messages, setMessages] = useState<any[]>([])

  // Conectar ao servidor WebSocket
  useEffect(() => {
    if (!userId) return

    socketRef.current = io(`${API_BASE}`, {
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5,
      transports: ['websocket', 'polling']
    })

    socketRef.current.on('connect', () => {
      console.log('✅ Conectado ao servidor em tempo real')
      setIsConnected(true)

      // Avisar que o usuário está online
      socketRef.current?.emit('user:online', {
        userId,
        name: userName,
        avatar: userAvatar
      })
    })

    socketRef.current.on('disconnect', () => {
      console.log('❌ Desconectado do servidor')
      setIsConnected(false)
    })

    socketRef.current.on('user:status-changed', (data) => {
      console.log(`👤 ${data.name} está ${data.status}`)
      setOnlineUsers(prev => new Map(prev).set(data.userId, {
        ...prev.get(data.userId),
        status: data.status
      }))
    })

    socketRef.current.on('message:received', (messageData) => {
      console.log('📨 Mensagem recebida:', messageData.id)
      setMessages(prev => [...prev, messageData])
    })

    socketRef.current.on('user:typing', (data) => {
      console.log(`✍️ ${data.userId} está digitando...`)
    })

    socketRef.current.on('call:incoming', (callData) => {
      console.log(`📞 Chamada recebida de ${callData.callerName}`)
    })

    return () => {
      socketRef.current?.disconnect()
    }
  }, [userId, userName, userAvatar])

  // Enviar mensagem
  const sendMessage = useCallback((recipientId: string, content: string, sharedSecret: string) => {
    if (!socketRef.current?.connected) {
      console.error('❌ Não conectado ao servidor')
      return
    }

    socketRef.current.emit('message:send', {
      senderId: userId,
      recipientId,
      content,
      type: 'text',
      sharedSecret
    })
  }, [userId])

  // Mostrar que está digitando
  const showTypingIndicator = useCallback((recipientId: string) => {
    socketRef.current?.emit('user:typing', {
      userId,
      recipientId,
      isTyping: true
    })

    setTimeout(() => {
      socketRef.current?.emit('user:typing', {
        userId,
        recipientId,
        isTyping: false
      })
    }, 3000)
  }, [userId])

  // Marcar mensagem como lida
  const markAsRead = useCallback((messageId: string, senderId: string) => {
    socketRef.current?.emit('message:read', {
      messageId,
      senderId
    })
  }, [])

  // Iniciar chamada
  const initiateCall = useCallback((recipientId: string, callType: 'audio' | 'video' = 'audio') => {
    socketRef.current?.emit('call:initiate', {
      callerId: userId,
      callerName: userName,
      recipientId,
      callType
    })
  }, [userId, userName])

  return {
    socket: socketRef.current,
    isConnected,
    onlineUsers,
    messages,
    sendMessage,
    showTypingIndicator,
    markAsRead,
    initiateCall
  }
}

export default useRealtimeConnection
