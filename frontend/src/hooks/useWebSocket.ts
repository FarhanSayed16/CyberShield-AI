import { useEffect, useRef, useCallback } from 'react'
import { useThreatsStore } from '../stores/useThreatsStore'
import { useUIStore } from '../stores/useUIStore'
import { useLiveStore } from '../stores/useLiveStore'
import toast from 'react-hot-toast'

const WS_BASE = (import.meta.env.VITE_WS_URL || 'ws://localhost:8000/api/ws/threats').replace(/\/$/, '')

function buildWsUrl(): string {
  const sep = WS_BASE.includes('?') ? '&' : '?'
  const jwt = localStorage.getItem('access_token')
  if (jwt) {
    return `${WS_BASE}${sep}token=${encodeURIComponent(jwt)}`
  }
  return WS_BASE
}

/**
 * useWebSocket — connects to backend WebSocket and auto-updates threat store.
 * Mount only under console routes (not landing).
 */
export function useWebSocket() {
  const wsRef = useRef<WebSocket | null>(null)
  const reconnectTimer = useRef<number | null>(null)
  const reconnectDelay = useRef(1000)
  const disposed = useRef(false)
  const fetchThreats = useThreatsStore((state) => state.fetchThreats)
  const bumpUnreadHighRisk = useUIStore((state) => state.bumpUnreadHighRisk)
  const setWsOpen = useLiveStore((state) => state.setWsOpen)
  const pushEvent = useLiveStore((state) => state.pushEvent)
  const pushAlert = useLiveStore((state) => state.pushAlert)

  const connect = useCallback(() => {
    if (disposed.current) return
    const state = wsRef.current?.readyState
    if (state === WebSocket.OPEN || state === WebSocket.CONNECTING) return
    if (!localStorage.getItem('access_token')) return

    const ws = new WebSocket(buildWsUrl())
    wsRef.current = ws

    ws.onopen = () => {
      if (disposed.current) {
        ws.close()
        return
      }
      reconnectDelay.current = 1000
      setWsOpen(true)
    }

    ws.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data)
        if (msg.type === 'ai_event' || msg.type === 'ai_event_update') {
          if (msg.data?.id) pushEvent(msg.data)
          return
        }
        if (msg.type === 'ai_alert') {
          if (msg.data?.id) {
            pushAlert(msg.data)
            if (msg.data.severity === 'HIGH' || msg.data.severity === 'CRITICAL') {
              toast(`${msg.data.severity}: ${msg.data.title || 'Risk alert'}`, { duration: 5000 })
            }
          }
          return
        }
        if (msg.type === 'new_threat') {
          const payload = msg.payload || {}
          fetchThreats(true)
          if (payload.threat_level === 'High Risk') {
            bumpUnreadHighRisk()
          }
          const icon =
            payload.threat_level === 'Safe' ? '✅' : payload.threat_level === 'High Risk' ? '🚨' : '⚠️'
          toast(`${icon} ${payload.threat_type || 'Scan'}: ${(payload.explanation || '').substring(0, 80)}`, {
            style: {
              background: 'rgb(var(--color-card))',
              color: 'rgb(var(--color-text-primary))',
              border: '1px solid rgb(var(--color-border))',
            },
            duration: 5000,
          })
        }
      } catch (e) {
        console.warn('[WS] Failed to parse message:', e)
      }
    }

    ws.onclose = () => {
      setWsOpen(false)
      if (!disposed.current) scheduleReconnect()
    }

    ws.onerror = () => {
      ws.close()
    }
    // scheduleReconnect is created from connect; listing it here would cycle.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetchThreats, bumpUnreadHighRisk, setWsOpen, pushEvent, pushAlert])

  const scheduleReconnect = useCallback(() => {
    if (disposed.current || reconnectTimer.current) return
    reconnectTimer.current = window.setTimeout(() => {
      reconnectTimer.current = null
      reconnectDelay.current = Math.min(reconnectDelay.current * 2, 30000)
      connect()
    }, reconnectDelay.current)
  }, [connect])

  useEffect(() => {
    disposed.current = false
    connect()

    const pingInterval = setInterval(() => {
      if (wsRef.current?.readyState === WebSocket.OPEN) {
        wsRef.current.send('ping')
      }
    }, 25000)

    return () => {
      disposed.current = true
      clearInterval(pingInterval)
      if (reconnectTimer.current) {
        clearTimeout(reconnectTimer.current)
        reconnectTimer.current = null
      }
      wsRef.current?.close()
      wsRef.current = null
    }
  }, [connect])
}
