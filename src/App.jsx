import React, { useState, useRef, useCallback, useEffect, useMemo } from 'react'
import {
  MessageCircle,
  BookOpen,
  Compass,
  User,
  Search,
  Plus,
  ChevronRight,
  QrCode,
  ScanLine,
  Smartphone,
  Gamepad2,
  Wallet,
  Settings as SettingsIcon,
  Send,
  Smile,
  Paperclip,
  ArrowLeft,
  MoreHorizontal,
  Copy,
  Share2,
  Reply,
  Trash2,
  CheckCheck,
  Clock,
  Star,
  Camera,
  CreditCard,
  MapPin,
  Music,
  Mic,
  Phone,
  Check,
  Image,
  Video,
  Users,
  UserPlus,
  FileText,
  LayoutGrid,
  Moon,
  Sun,
  Lock,
  Globe,
  Eye,
  Bell,
  Shield,
  HelpCircle,
  Info,
  Edit3,
  Hash,
  MessageSquare,
  AtSign,
  CircleDot,
  Circle,
  X,
  ChevronDown,
} from 'lucide-react'
import { BrowserRouter, Routes, Route, useNavigate, useLocation, useParams } from 'react-router-dom'

const THEME = {
  primary: '#07C160',
  background: '#EDEDED',
  white: '#FFFFFF',
  text: '#191919',
  textSecondary: '#999999',
  divider: '#E5E5E5',
  red: '#FA5151',
  lightGray: '#F5F5F5',
  chatBg: '#EDEDED',
  bubbleGreen: '#95EC69',
  bubbleWhite: '#FFFFFF',
}

const mockMessages = [
  { id: 1, name: '文件传输助手', avatar: '📁', lastMessage: '[图片]', time: Date.now() - 300000, unread: 0, pinned: true },
  { id: 2, name: '产品经理-张三', avatar: '👨', lastMessage: '这个需求什么时候能上线？', time: Date.now() - 1800000, unread: 3, pinned: false },
  { id: 3, name: '前端技术交流群', avatar: '👥', lastMessage: '李四: 有人用过最新的 React 19 吗？', time: Date.now() - 7200000, unread: 12, pinned: false },
  { id: 4, name: '王五', avatar: '👩', lastMessage: '好的，收到', time: Date.now() - 86400000, unread: 0, pinned: false },
  { id: 5, name: '订阅号消息', avatar: '📰', lastMessage: '36氪: AI行业最新进展...', time: Date.now() - 86400000 * 2, unread: 5, pinned: false },
  { id: 6, name: '微信团队', avatar: '💬', lastMessage: '欢迎使用微信', time: Date.now() - 86400000 * 3, unread: 0, pinned: false },
  { id: 7, name: '老妈', avatar: '👵', lastMessage: '记得按时吃饭', time: Date.now() - 86400000 * 5, unread: 0, pinned: false },
  { id: 8, name: '赵六', avatar: '👴', lastMessage: '项目文档已发送', time: Date.now() - 86400000 * 7, unread: 0, pinned: false },
]

const mockChatMessages = [
  { id: 1, text: '你好，在吗？', isMe: false, time: Date.now() - 3600000, status: 'read' },
  { id: 2, text: '在的，有什么事？', isMe: true, time: Date.now() - 3500000, status: 'read' },
  { id: 3, text: '明天有空吗？想约你吃个饭', isMe: false, time: Date.now() - 3400000, status: 'read' },
  { id: 4, text: '可以啊，几点？', isMe: true, time: Date.now() - 3300000, status: 'read' },
  { id: 5, text: '中午12点怎么样？', isMe: false, time: Date.now() - 3200000, status: 'read' },
  { id: 6, text: '好的，在哪里见面？', isMe: true, time: Date.now() - 3100000, status: 'read' },
  { id: 7, text: '就公司楼下那家餐厅吧', isMe: false, time: Date.now() - 3000000, status: 'read' },
  { id: 8, text: '没问题，明天见！', isMe: true, time: Date.now() - 2900000, status: 'sent' },
]

const mockContacts = [
  { id: 'A', items: [{ name: '艾伦', avatar: '🧑' }, { name: '安琪', avatar: '👩' }] },
  { id: 'B', items: [{ name: '白杨', avatar: '👨' }, { name: '白雪', avatar: '👩' }] },
  { id: 'C', items: [{ name: '曹操', avatar: '👴' }, { name: '蔡文姬', avatar: '👩' }] },
  { id: 'D', items: [{ name: '貂蝉', avatar: '👩' }, { name: '达摩', avatar: '👴' }] },
  { id: 'G', items: [{ name: '关羽', avatar: '👴' }, { name: '公孙离', avatar: '👩' }] },
  { id: 'H', items: [{ name: '韩信', avatar: '👨' }, { name: '花木兰', avatar: '👩' }] },
  { id: 'L', items: [{ name: '刘备', avatar: '👴' }, { name: '吕布', avatar: '👨' }] },
  { id: 'M', items: [{ name: '马超', avatar: '👨' }, { name: '墨子', avatar: '👴' }] },
  { id: 'S', items: [{ name: '孙尚香', avatar: '👩' }, { name: '司马懿', avatar: '👴' }] },
  { id: 'W', items: [{ name: '王昭君', avatar: '👩' }, { name: '武则天', avatar: '👩' }] },
  { id: 'Z', items: [{ name: '赵云', avatar: '👨' }, { name: '张三', avatar: '👨' }, { name: '周瑜', avatar: '👴' }] },
]

const discoverItems = [
  { id: 'moments', icon: <Camera size={20} color={THEME.primary} />, label: '朋友圈', hasRedDot: true },
  { id: 'scan', icon: <ScanLine size={20} color={THEME.primary} />, label: '扫一扫' },
  { id: 'shake', icon: <Smartphone size={20} color={THEME.primary} />, label: '摇一摇' },
  { id: 'browse', icon: <Compass size={20} color={THEME.primary} />, label: '看一看' },
  { id: 'search', icon: <Search size={20} color={THEME.primary} />, label: '搜一搜' },
  { id: 'nearby', icon: <MapPin size={20} color={THEME.primary} />, label: '附近' },
  { id: 'shopping', icon: <CreditCard size={20} color={THEME.primary} />, label: '购物' },
  { id: 'games', icon: <Gamepad2 size={20} color={THEME.primary} />, label: '游戏', hasRedDot: true },
]

const profileItems = [
  { id: 'pay', icon: <Wallet size={20} color={THEME.primary} />, label: '服务' },
  { id: 'favorites', icon: <Star size={20} color={THEME.primary} />, label: '收藏' },
  { id: 'moments', icon: <Image size={20} color={THEME.primary} />, label: '朋友圈' },
  { id: 'cards', icon: <CreditCard size={20} color={THEME.primary} />, label: '卡包' },
  { id: 'emotions', icon: <Smile size={20} color={THEME.primary} />, label: '表情' },
]

const settingsItems = [
  { id: 'account', icon: <Shield size={20} color={THEME.primary} />, label: '账号与安全' },
  { id: 'privacy', icon: <Lock size={20} color={THEME.primary} />, label: '朋友权限' },
  { id: 'general', icon: <SettingsIcon size={20} color={THEME.primary} />, label: '通用' },
  { id: 'chats', icon: <MessageSquare size={20} color={THEME.primary} />, label: '聊天' },
  { id: 'storage', icon: <CircleDot size={20} color={THEME.primary} />, label: '存储空间' },
  { id: 'notifications', icon: <Bell size={20} color={THEME.primary} />, label: '新消息通知' },
  { id: 'darkmode', icon: <Moon size={20} color={THEME.primary} />, label: '深色模式' },
  { id: 'about', icon: <Info size={20} color={THEME.primary} />, label: '关于微信' },
]

const serviceItems = [
  { id: 'pay', icon: <Wallet size={22} />, label: '钱包', color: '#07C160' },
  { id: 'transfer', icon: <CreditCard size={22} />, label: '收付款', color: '#07C160' },
  { id: 'bankcard', icon: <CreditCard size={22} />, label: '银行卡', color: '#07C160' },
  { id: 'balance', icon: <CreditCard size={22} />, label: '零钱', color: '#FA9D3B' },
  { id: 'phone', icon: <Phone size={22} />, label: '手机充值', color: '#07C160' },
  { id: 'city', icon: <Globe size={22} />, label: '城市服务', color: '#1E88E5' },
  { id: 'music', icon: <Music size={22} />, label: '音乐', color: '#07C160' },
  { id: 'video', icon: <Video size={22} />, label: '腾讯视频', color: '#4A90D9' },
]

const formatTime = (timestamp) => {
  const now = new Date()
  const msgDate = new Date(timestamp)
  const diff = now - msgDate
  if (diff < 60000) return '刚刚'
  if (diff < 3600000) return `${Math.floor(diff / 60000)}分钟前`
  if (diff < 86400000) return msgDate.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
  if (diff < 172800000) return '昨天'
  return msgDate.toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' })
}

const mockNearbyUsers = [
  { id: 1, name: '小红', avatar: '👩', distance: '100m', signature: '生活不止眼前的苟且', time: '3分钟前' },
  { id: 2, name: '小明', avatar: '👨', distance: '200m', signature: '今天天气真好', time: '5分钟前' },
  { id: 3, name: '小李', avatar: '🧑', distance: '500m', signature: '努力成为更好的自己', time: '10分钟前' },
  { id: 4, name: '小张', avatar: '👩', distance: '800m', signature: '世界那么大，我想去看看', time: '15分钟前' },
  { id: 5, name: '小王', avatar: '👨', distance: '1km', signature: '简单生活，快乐每一天', time: '30分钟前' },
]

function PullToRefresh({ children, onRefresh }) {
  const [refreshing, setRefreshing] = useState(false)
  const startY = useRef(0)
  const pullDistance = useRef(0)
  const handleTouchStart = useCallback((e) => { startY.current = e.touches[0].clientY }, [])
  const handleTouchMove = useCallback((e) => { if (window.scrollY === 0) pullDistance.current = e.touches[0].clientY - startY.current }, [])
  const handleTouchEnd = useCallback(async () => {
    if (pullDistance.current > 80 && !refreshing) { setRefreshing(true); await onRefresh?.(); setRefreshing(false) }
    pullDistance.current = 0
  }, [refreshing, onRefresh])
  return (
    <div onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd} style={{ position: 'relative' }}>
      {refreshing && (
        <div style={{ position: 'absolute', top: -50, left: '50%', transform: 'translateX(-50%)', padding: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: 20, height: 20, border: `2px solid ${THEME.divider}`, borderTopColor: THEME.primary, borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
          <span style={{ fontSize: 12, color: THEME.textSecondary }}>刷新中...</span>
        </div>
      )}
      {children}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } } @keyframes scanLine { 0% { top: 0; } 50% { top: calc(100% - 2px); } 100% { top: 0; } }`}</style>
    </div>
  )
}

function LongPressMenu({ visible, onClose, onSelect }) {
  if (!visible) return null
  const menuItems = [
    { icon: <Copy size={16} />, label: '复制' },
    { icon: <Share2 size={16} />, label: '转发' },
    { icon: <Reply size={16} />, label: '引用' },
    { icon: <Star size={16} />, label: '收藏' },
    { icon: <Trash2 size={16} />, label: '删除' },
  ]
  return (
    <>
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.3)', zIndex: 1000 }} onClick={onClose} />
      <div style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: THEME.white, borderRadius: 12, overflow: 'hidden', zIndex: 1001, minWidth: 160 }}>
        {menuItems.map((item, index) => (
          <div key={index} style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: index < menuItems.length - 1 ? `0.5px solid ${THEME.divider}` : 'none', cursor: 'pointer' }} onClick={() => { onSelect?.(item.label); onClose() }}>
            {item.icon}<span style={{ fontSize: 14 }}>{item.label}</span>
          </div>
        ))}
      </div>
    </>
  )
}

function PlusMenu({ visible, onClose }) {
  if (!visible) return null
  const items = [
    { icon: <UserPlus size={18} />, label: '添加朋友' },
    { icon: <Users size={18} />, label: '发起群聊' },
    { icon: <ScanLine size={18} />, label: '扫一扫' },
    { icon: <CreditCard size={18} />, label: '收付款' },
  ]
  return (
    <>
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 999 }} onClick={onClose} />
      <div style={{ position: 'fixed', top: 48, right: 8, background: '#4C4C4C', borderRadius: 8, padding: '4px 0', zIndex: 1000, minWidth: 160 }}>
        {items.map((item, index) => (
          <div key={index} style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12, color: THEME.white, cursor: 'pointer', fontSize: 15 }} onClick={onClose}>
            <div style={{ width: 24, height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{item.icon}</div>
            {item.label}
          </div>
        ))}
      </div>
    </>
  )
}

function BottomNav() {
  const navigate = useNavigate()
  const location = useLocation()
  const tabs = [
    { path: '/', icon: MessageCircle, label: '微信', badge: 3 },
    { path: '/contacts', icon: BookOpen, label: '通讯录' },
    { path: '/discover', icon: Compass, label: '发现' },
    { path: '/profile', icon: User, label: '我' },
  ]
  const isActive = (path) => path === '/' ? location.pathname === '/' : location.pathname.startsWith(path)
  return (
    <div style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 430, height: 'calc(50px + env(safe-area-inset-bottom))', paddingBottom: 'env(safe-area-inset-bottom)', background: THEME.white, borderTop: `0.5px solid ${THEME.divider}`, display: 'flex', zIndex: 100 }}>
      {tabs.map((tab) => {
        const active = isActive(tab.path)
        return (
          <div key={tab.path} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2, cursor: 'pointer', position: 'relative' }} onClick={() => navigate(tab.path)}>
            <div style={{ position: 'relative' }}>
              <tab.icon size={22} color={active ? THEME.primary : '#999'} fill={active ? THEME.primary : 'none'} />
              {tab.badge && (
                <div style={{ position: 'absolute', top: -4, right: -8, minWidth: 16, height: 16, background: THEME.red, borderRadius: 8, color: THEME.white, fontSize: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 3px' }}>{tab.badge}</div>
              )}
            </div>
            <span style={{ fontSize: 10, color: active ? THEME.primary : '#999' }}>{tab.label}</span>
          </div>
        )
      })}
    </div>
  )
}

function Header({ title, showBack, onBack, rightIcon, onRightClick, noBorder }) {
  const navigate = useNavigate()
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, height: 44, background: THEME.background, borderBottom: noBorder ? 'none' : `0.5px solid ${THEME.divider}`, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, maxWidth: 430, margin: '0 auto' }}>
      {showBack && (
        <div style={{ position: 'absolute', left: 12, display: 'flex', alignItems: 'center', cursor: 'pointer', padding: '8px' }} onClick={onBack || (() => navigate(-1))}>
          <ArrowLeft size={22} color={THEME.text} />
        </div>
      )}
      <span style={{ fontSize: 17, fontWeight: 500 }}>{title}</span>
      {rightIcon && (
        <div style={{ position: 'absolute', right: 12, display: 'flex', alignItems: 'center', cursor: 'pointer', padding: '8px' }} onClick={onRightClick}>
          {rightIcon}
        </div>
      )}
    </div>
  )
}

function PageWrapper({ children, paddingBottom = 70 }) {
  return (
    <div style={{ maxWidth: 430, margin: '0 auto', background: THEME.background, minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
      {children}
    </div>
  )
}

function MessageList() {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [showPlus, setShowPlus] = useState(false)
  const filteredMessages = useMemo(() => {
    if (!searchQuery) return mockMessages
    return mockMessages.filter(msg => msg.name.toLowerCase().includes(searchQuery.toLowerCase()))
  }, [searchQuery])
  const pinnedMessages = filteredMessages.filter(m => m.pinned)
  const otherMessages = filteredMessages.filter(m => !m.pinned)
  const handleRefresh = useCallback(async () => { await new Promise(resolve => setTimeout(resolve, 1000)) }, [])

  return (
    <PageWrapper>
      <div style={{ background: THEME.background, minHeight: '100vh' }}>
        <Header title="微信" rightIcon={<Plus size={22} color={THEME.text} />} onRightClick={() => setShowPlus(true)} noBorder />
        <div style={{ margin: '8px 12px', background: THEME.white, borderRadius: 6, padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Search size={16} color={THEME.textSecondary} />
          <input type="text" placeholder="搜索" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={{ flex: 1, border: 'none', outline: 'none', fontSize: 14, background: 'transparent' }} />
        </div>
        <div style={{ paddingTop: 96, paddingBottom: 70 }}>
          <PullToRefresh onRefresh={handleRefresh}>
            {[...pinnedMessages, ...otherMessages].map((msg, index, arr) => {
              const showDivider = index < arr.length - 1
              return (
                <div key={msg.id} style={{ background: THEME.white, minHeight: 64, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: showDivider ? `0.5px solid ${THEME.divider}` : 'none', cursor: 'pointer', position: 'relative' }} onClick={() => navigate(`/chat/${msg.id}`)}>
                  <div style={{ width: 44, height: 44, borderRadius: 6, background: THEME.lightGray, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>{msg.avatar}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 16, fontWeight: 400 }}>{msg.name}</span>
                      <span style={{ fontSize: 11, color: THEME.textSecondary }}>{formatTime(msg.time)}</span>
                    </div>
                    <div style={{ fontSize: 13, color: THEME.textSecondary, marginTop: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{msg.lastMessage}</div>
                  </div>
                  {msg.pinned && <div style={{ position: 'absolute', top: 8, right: 16, color: THEME.primary, fontSize: 12 }}>📌</div>}
                  {msg.unread > 0 && (
                    <div style={{ position: 'absolute', right: 16, bottom: 12, minWidth: 18, height: 18, background: THEME.red, borderRadius: 9, color: THEME.white, fontSize: 11, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 5px' }}>{msg.unread}</div>
                  )}
                </div>
              )
            })}
          </PullToRefresh>
        </div>
        <BottomNav />
        <PlusMenu visible={showPlus} onClose={() => setShowPlus(false)} />
      </div>
    </PageWrapper>
  )
}

function ChatDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [messages, setMessages] = useState(mockChatMessages)
  const [inputValue, setInputValue] = useState('')
  const [longPressMenu, setLongPressMenu] = useState({ visible: false, messageId: null })
  const messagesEndRef = useRef(null)
  const chat = mockMessages.find(m => m.id === parseInt(id)) || mockMessages[0]

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  const handleSend = useCallback(() => {
    if (!inputValue.trim()) return
    const newMsg = { id: Date.now(), text: inputValue, isMe: true, time: Date.now(), status: 'sent' }
    setMessages(prev => [...prev, newMsg])
    setInputValue('')
    setTimeout(() => setMessages(prev => prev.map(m => m.id === newMsg.id ? { ...m, status: 'delivered' } : m)), 1000)
    setTimeout(() => setMessages(prev => prev.map(m => m.id === newMsg.id ? { ...m, status: 'read' } : m)), 2000)
  }, [inputValue])

  const handleKeyPress = useCallback((e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() } }, [handleSend])

  return (
    <div style={{ background: THEME.chatBg, minHeight: '100vh', maxWidth: 430, margin: '0 auto', position: 'relative', overflow: 'hidden' }}>
      <Header title={chat.name} showBack rightIcon={<MoreHorizontal size={22} color={THEME.text} />} />
      <div style={{ paddingTop: 44, paddingBottom: 60 }}>
        <div style={{ padding: '12px 12px 80px' }}>
          {messages.map((msg) => (
            <div key={msg.id} style={{ display: 'flex', justifyContent: msg.isMe ? 'flex-end' : 'flex-start', marginBottom: 12, position: 'relative' }} onContextMenu={(e) => { e.preventDefault(); setLongPressMenu({ visible: true, messageId: msg.id }) }}>
              {!msg.isMe && (<div style={{ width: 36, height: 36, borderRadius: 6, background: THEME.lightGray, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, marginRight: 8, flexShrink: 0 }}>{chat.avatar}</div>)}
              <div style={{ maxWidth: '70%', padding: '8px 12px', borderRadius: 4, background: msg.isMe ? THEME.bubbleGreen : THEME.bubbleWhite, position: 'relative', fontSize: 16, lineHeight: 1.4 }}>
                {msg.text}
                {msg.isMe && (
                  <div style={{ position: 'absolute', right: -18, bottom: 2, display: 'flex', alignItems: 'center' }}>
                    {msg.status === 'sent' && <Clock size={12} color={THEME.textSecondary} />}
                    {msg.status === 'delivered' && <Check size={12} color={THEME.textSecondary} />}
                    {msg.status === 'read' && <CheckCheck size={12} color={THEME.primary} />}
                  </div>
                )}
              </div>
              {msg.isMe && <div style={{ width: 36, marginLeft: 8 }} />}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>
      <div style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 430, background: '#F7F7F7', borderTop: `0.5px solid ${THEME.divider}`, padding: '8px 12px', paddingBottom: 'calc(8px + env(safe-area-inset-bottom))', display: 'flex', alignItems: 'center', gap: 8, zIndex: 100 }}>
        <div style={{ cursor: 'pointer' }}><Mic size={24} color={THEME.textSecondary} /></div>
        <input type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} onKeyDown={handleKeyPress} placeholder="输入消息..." style={{ flex: 1, border: 'none', outline: 'none', padding: '8px 12px', borderRadius: 6, fontSize: 16, background: THEME.white }} />
        {inputValue ? (
          <div onClick={handleSend} style={{ cursor: 'pointer', background: THEME.primary, color: THEME.white, padding: '6px 12px', borderRadius: 6, fontSize: 14, display: 'flex', alignItems: 'center', gap: 4 }}><Send size={16} />发送</div>
        ) : (
          <>
            <div style={{ cursor: 'pointer' }}><Smile size={24} color={THEME.textSecondary} /></div>
            <div style={{ cursor: 'pointer' }}><Paperclip size={24} color={THEME.textSecondary} /></div>
          </>
        )}
      </div>
      <LongPressMenu visible={longPressMenu.visible} onClose={() => setLongPressMenu({ visible: false, messageId: null })} onSelect={(action) => console.log(`${action} message ${longPressMenu.messageId}`)} />
    </div>
  )
}

function Contacts() {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(null)
  const [showPlus, setShowPlus] = useState(false)
  const filteredContacts = useMemo(() => {
    if (!searchQuery) return mockContacts
    return mockContacts.map(group => ({ ...group, items: group.items.filter(item => item.name.toLowerCase().includes(searchQuery.toLowerCase())) })).filter(group => group.items.length > 0)
  }, [searchQuery])
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
  const scrollToLetter = useCallback((letter) => { setActiveIndex(letter); const element = document.getElementById(`group-${letter}`); if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' }) }, [])
  const specialItems = [
    { icon: <UserPlus size={18} color={THEME.white} />, label: '新的朋友', bg: '#FA9D3B', route: '/new-friends' },
    { icon: <Users size={18} color={THEME.white} />, label: '群聊', bg: '#07C160', route: '/group-chats' },
    { icon: <Hash size={18} color={THEME.white} />, label: '标签', bg: '#1E88E5', route: '/tags' },
    { icon: <AtSign size={18} color={THEME.white} />, label: '公众号', bg: '#1E88E5', route: '/official-accounts' },
  ]

  return (
    <PageWrapper>
      <div style={{ background: THEME.background, minHeight: '100vh' }}>
        <Header title="通讯录" rightIcon={<Plus size={22} color={THEME.text} />} onRightClick={() => setShowPlus(true)} />
        <div style={{ margin: '8px 12px', background: THEME.white, borderRadius: 6, padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Search size={16} color={THEME.textSecondary} />
          <input type="text" placeholder="搜索联系人" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={{ flex: 1, border: 'none', outline: 'none', fontSize: 14, background: 'transparent' }} />
        </div>
        <div style={{ paddingTop: 96, paddingBottom: 70 }}>
          {specialItems.map((item) => (
            <div key={item.label} style={{ background: THEME.white, minHeight: 44, padding: '0 16px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: `0.5px solid ${THEME.divider}`, cursor: 'pointer' }} onClick={() => item.route && navigate(item.route)}>
              <div style={{ width: 36, height: 36, borderRadius: 6, background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{item.icon}</div>
              <span style={{ fontSize: 16 }}>{item.label}</span>
            </div>
          ))}
          {filteredContacts.map((group) => (
            <div key={group.id} id={`group-${group.id}`}>
              <div style={{ padding: '4px 16px', background: THEME.background, fontSize: 13, color: THEME.textSecondary }}>{group.id}</div>
              {group.items.map((contact) => (
                <div key={contact.name} style={{ background: THEME.white, minHeight: 44, padding: '8px 16px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: `0.5px solid ${THEME.divider}`, cursor: 'pointer' }} onClick={() => navigate(`/chat/${contact.name}`)}>
                  <div style={{ width: 36, height: 36, borderRadius: 6, background: THEME.lightGray, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>{contact.avatar}</div>
                  <span style={{ fontSize: 16 }}>{contact.name}</span>
                </div>
              ))}
            </div>
          ))}
          <div style={{ textAlign: 'center', padding: 20, color: THEME.textSecondary, fontSize: 12 }}>共 {mockContacts.reduce((sum, g) => sum + g.items.length, 0)} 位联系人</div>
        </div>
        <div style={{ position: 'fixed', right: 8, top: '50%', transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 50 }}>
          {letters.map((letter) => (
            <div key={letter} style={{ width: 20, height: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: activeIndex === letter ? THEME.primary : THEME.textSecondary, cursor: 'pointer', fontWeight: activeIndex === letter ? 600 : 400 }} onClick={() => scrollToLetter(letter)}>{letter}</div>
          ))}
        </div>
        <BottomNav />
        <PlusMenu visible={showPlus} onClose={() => setShowPlus(false)} />
      </div>
    </PageWrapper>
  )
}

function Discover() {
  const navigate = useNavigate()
  const handleItemClick = useCallback((itemId) => {
    const routes = { nearby: '/nearby', moments: '/moments', scan: '/scan', shake: '/shake', browse: '/browse', search: '/search-feature', shopping: '/shopping', games: '/games' }
    if (routes[itemId]) navigate(routes[itemId])
  }, [navigate])
  const renderGroup = (items) => (
    <div style={{ background: THEME.white, marginBottom: 8 }}>
      {items.map((item, index) => (
        <div key={item.id} style={{ minHeight: 44, padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: index < items.length - 1 ? `0.5px solid ${THEME.divider}` : 'none', cursor: 'pointer' }} onClick={() => handleItemClick(item.id)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>{item.icon}<span style={{ fontSize: 16 }}>{item.label}</span></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {item.hasRedDot && <div style={{ width: 8, height: 8, borderRadius: 4, background: THEME.red }} />}
            <ChevronRight size={16} color={THEME.textSecondary} />
          </div>
        </div>
      ))}
    </div>
  )
  return (
    <PageWrapper>
      <div style={{ background: THEME.background, minHeight: '100vh' }}>
        <Header title="发现" />
        <div style={{ paddingTop: 52, paddingBottom: 70 }}>
          {renderGroup(discoverItems.slice(0, 3))}
          {renderGroup(discoverItems.slice(3, 6))}
          {renderGroup(discoverItems.slice(6))}
        </div>
        <BottomNav />
      </div>
    </PageWrapper>
  )
}

function Nearby() {
  const [loading, setLoading] = useState(false)
  const handleRefresh = useCallback(async () => { setLoading(true); await new Promise(resolve => setTimeout(resolve, 1500)); setLoading(false) }, [])
  return (
    <div style={{ background: THEME.background, minHeight: '100vh', maxWidth: 430, margin: '0 auto', position: 'relative', overflow: 'hidden' }}>
      <Header title="附近的人" showBack />
      <div style={{ paddingTop: 44, paddingBottom: 20 }}>
        <div style={{ padding: '16px', background: THEME.white, margin: '8px 12px', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><MapPin size={16} color={THEME.primary} /><span style={{ fontSize: 14, color: THEME.textSecondary }}>当前位置：北京市·朝阳区</span></div>
          <div style={{ cursor: 'pointer', color: THEME.primary, fontSize: 14, display: 'flex', alignItems: 'center', gap: 4 }} onClick={handleRefresh}>
            <div style={{ width: 16, height: 16, border: `2px solid ${THEME.divider}`, borderTopColor: THEME.primary, borderRadius: '50%', animation: loading ? 'spin 0.8s linear infinite' : 'none' }} />刷新
          </div>
        </div>
        <div style={{ background: THEME.white }}>
          {mockNearbyUsers.map((user, index) => (
            <div key={user.id} style={{ minHeight: 64, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: index < mockNearbyUsers.length - 1 ? `0.5px solid ${THEME.divider}` : 'none', cursor: 'pointer' }}>
              <div style={{ width: 44, height: 44, borderRadius: 6, background: THEME.lightGray, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>{user.avatar}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><span style={{ fontSize: 16 }}>{user.name}</span><span style={{ fontSize: 12, color: THEME.textSecondary }}>{user.distance}</span></div>
                <div style={{ fontSize: 13, color: THEME.textSecondary, marginTop: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.signature}</div>
                <div style={{ fontSize: 11, color: THEME.textSecondary, marginTop: 2 }}>{user.time}在线</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', padding: '16px', color: THEME.textSecondary, fontSize: 12 }}>共找到 {mockNearbyUsers.length} 位附近的人</div>
      </div>
    </div>
  )
}

function Moments() {
  const [posts] = useState([
    { id: 1, user: '张三', avatar: '👨', text: '今天天气真好，出去走走~', images: ['🌞', '🌳', '🚶'], time: '2小时前', likes: ['李四', '王五'], comments: [{ user: '李四', text: '好羡慕啊！' }] },
    { id: 2, user: '李四', avatar: '👩', text: '晚餐时间，自己做的美食', images: ['🍕', '🍷'], time: '5小时前', likes: ['张三'], comments: [] },
  ])
  return (
    <div style={{ background: '#000', minHeight: '100vh', maxWidth: 430, margin: '0 auto', position: 'relative', overflow: 'hidden' }}>
      <Header title="朋友圈" showBack />
      <div style={{ paddingTop: 44 }}>
        <div style={{ height: 200, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', position: 'relative', display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-end', padding: 16 }}>
          <div style={{ width: 64, height: 64, borderRadius: 8, background: THEME.white, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, marginBottom: -32 }}>👤</div>
        </div>
        <div style={{ paddingTop: 40, background: THEME.white, minHeight: '100vh' }}>
          {posts.map((post) => (
            <div key={post.id} style={{ padding: '12px 16px', borderBottom: `0.5px solid ${THEME.divider}` }}>
              <div style={{ display: 'flex', gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 6, background: THEME.lightGray, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>{post.avatar}</div>
                <div style={{ flex: 1 }}>
                  <span style={{ color: '#576B95', fontSize: 14, fontWeight: 500 }}>{post.user}</span>
                  <div style={{ fontSize: 14, marginTop: 4, lineHeight: 1.5 }}>{post.text}</div>
                  <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                    {post.images.map((img, i) => (<div key={i} style={{ width: 80, height: 80, background: THEME.lightGray, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32 }}>{img}</div>))}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 12, color: THEME.textSecondary }}><span>{post.time}</span><MoreHorizontal size={16} color={THEME.textSecondary} /></div>
                  {post.likes.length > 0 && (<div style={{ marginTop: 8, padding: '6px 8px', background: '#F7F7F7', borderRadius: 4, fontSize: 13, color: '#576B95' }}>❤️ {post.likes.join('、')}</div>)}
                  {post.comments.map((comment, i) => (<div key={i} style={{ marginTop: 4, fontSize: 13 }}><span style={{ color: '#576B95' }}>{comment.user}</span><span>: {comment.text}</span></div>))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function GenericPage({ title, icon, description }) {
  return (
    <div style={{ background: THEME.background, minHeight: '100vh', maxWidth: 430, margin: '0 auto', position: 'relative', overflow: 'hidden' }}>
      <Header title={title} showBack />
      <div style={{ paddingTop: 44, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: 'calc(100vh - 44px)', color: THEME.textSecondary }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>{icon}</div>
        <div style={{ fontSize: 16 }}>{description}</div>
        <div style={{ fontSize: 12, marginTop: 8, opacity: 0.6 }}>功能开发中...</div>
      </div>
    </div>
  )
}

function Scan() {
  return (
    <div style={{ background: '#000', minHeight: '100vh', maxWidth: 430, margin: '0 auto', position: 'relative', overflow: 'hidden' }}>
      <Header title="扫一扫" showBack />
      <div style={{ paddingTop: 44, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: 'calc(100vh - 44px)', color: THEME.white }}>
        <div style={{ width: 240, height: 240, border: '2px solid #07C160', borderRadius: 12, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: '100%', height: 2, background: '#07C160', position: 'absolute', animation: 'scanLine 2s linear infinite' }} />
          <QrCode size={64} color="#07C160" />
        </div>
        <div style={{ marginTop: 24, fontSize: 14 }}>将二维码放入框内，即可自动扫描</div>
      </div>
    </div>
  )
}

function Shake() {
  return (
    <div style={{ background: THEME.background, minHeight: '100vh', maxWidth: 430, margin: '0 auto', position: 'relative', overflow: 'hidden' }}>
      <Header title="摇一摇" showBack />
      <div style={{ paddingTop: 44, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: 'calc(100vh - 44px)', color: THEME.textSecondary }}>
        <div style={{ fontSize: 80, marginBottom: 24 }}>🤳</div>
        <div style={{ fontSize: 16, marginBottom: 8 }}>摇动手机</div>
        <div style={{ fontSize: 14 }}>看看同时刻谁在摇动手机</div>
      </div>
    </div>
  )
}

function Profile() {
  const navigate = useNavigate()
  const profileRoutes = { pay: '/services', favorites: '/favorites', moments: '/moments', cards: '/cards', emotions: '/emotions', settings: '/settings' }
  return (
    <PageWrapper>
      <div style={{ background: THEME.background, minHeight: '100vh' }}>
        <Header title="我" />
        <div style={{ paddingTop: 52, paddingBottom: 70 }}>
          <div style={{ background: THEME.white, padding: '24px 16px', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 16, cursor: 'pointer' }} onClick={() => navigate('/profile-edit')}>
            <div style={{ width: 64, height: 64, borderRadius: 12, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32 }}>👤</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 20, fontWeight: 500, marginBottom: 4 }}>微信用户</div>
              <div style={{ fontSize: 14, color: THEME.textSecondary }}>微信号：wechat_user_2024</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><QrCode size={20} color={THEME.textSecondary} /><ChevronRight size={16} color={THEME.textSecondary} /></div>
          </div>
          <div style={{ background: THEME.white }}>
            {profileItems.map((item, index) => (
              <div key={item.id} style={{ minHeight: 44, padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: index < profileItems.length - 1 ? `0.5px solid ${THEME.divider}` : 'none', cursor: 'pointer' }} onClick={() => profileRoutes[item.id] && navigate(profileRoutes[item.id])}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>{item.icon}<span style={{ fontSize: 16 }}>{item.label}</span></div>
                <ChevronRight size={16} color={THEME.textSecondary} />
              </div>
            ))}
          </div>
        </div>
        <BottomNav />
      </div>
    </PageWrapper>
  )
}

function Settings() {
  const navigate = useNavigate()
  return (
    <div style={{ background: THEME.background, minHeight: '100vh', maxWidth: 430, margin: '0 auto', position: 'relative', overflow: 'hidden' }}>
      <Header title="设置" showBack />
      <div style={{ paddingTop: 44, paddingBottom: 20 }}>
        <div style={{ background: THEME.white, marginTop: 8 }}>
          {settingsItems.map((item, index) => (
            <div key={item.id} style={{ minHeight: 44, padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: index < settingsItems.length - 1 ? `0.5px solid ${THEME.divider}` : 'none', cursor: 'pointer' }} onClick={() => navigate(`/generic/${item.id}`)}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>{item.icon}<span style={{ fontSize: 16 }}>{item.label}</span></div>
              <ChevronRight size={16} color={THEME.textSecondary} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function Services() {
  return (
    <div style={{ background: THEME.background, minHeight: '100vh', maxWidth: 430, margin: '0 auto', position: 'relative', overflow: 'hidden' }}>
      <Header title="服务" showBack />
      <div style={{ paddingTop: 44 }}>
        <div style={{ background: 'linear-gradient(135deg, #07C160 0%, #06AD56 100%)', padding: '24px 16px', display: 'flex', justifyContent: 'space-around', marginBottom: 8 }}>
          {serviceItems.slice(0, 4).map((item) => (
            <div key={item.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, color: THEME.white, cursor: 'pointer' }}>
              <div style={{ width: 40, height: 40, borderRadius: 8, background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{item.icon}</div>
              <span style={{ fontSize: 12 }}>{item.label}</span>
            </div>
          ))}
        </div>
        <div style={{ background: THEME.white }}>
          {serviceItems.slice(4).map((item, index) => (
            <div key={item.id} style={{ minHeight: 44, padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: index < serviceItems.slice(4).length - 1 ? `0.5px solid ${THEME.divider}` : 'none', cursor: 'pointer' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', color: THEME.white }}>{item.icon}</div>
                <span style={{ fontSize: 16 }}>{item.label}</span>
              </div>
              <ChevronRight size={16} color={THEME.textSecondary} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function NewFriends() {
  const [requests] = useState([
    { id: 1, name: '小红', avatar: '👩', time: '昨天', message: '我是小红，加我好友吧' },
    { id: 2, name: '小明', avatar: '👨', time: '3天前', message: '通过群聊添加' },
  ])
  return (
    <div style={{ background: THEME.background, minHeight: '100vh', maxWidth: 430, margin: '0 auto', position: 'relative', overflow: 'hidden' }}>
      <Header title="新的朋友" showBack />
      <div style={{ paddingTop: 44, background: THEME.white }}>
        {requests.map((item, index) => (
          <div key={item.id} style={{ minHeight: 56, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: index < requests.length - 1 ? `0.5px solid ${THEME.divider}` : 'none' }}>
            <div style={{ width: 40, height: 40, borderRadius: 6, background: THEME.lightGray, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>{item.avatar}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 16 }}>{item.name}</span>
                <span style={{ fontSize: 12, color: THEME.textSecondary }}>{item.time}</span>
              </div>
              <div style={{ fontSize: 13, color: THEME.textSecondary, marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.message}</div>
            </div>
            <div style={{ padding: '4px 16px', background: THEME.white, border: `1px solid ${THEME.divider}`, borderRadius: 4, fontSize: 13, color: THEME.text, cursor: 'pointer' }}>接受</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function GroupChats() {
  const [groups] = useState([
    { id: 1, name: '前端技术交流群', avatar: '👥', members: 128 },
    { id: 2, name: '产品讨论组', avatar: '💬', members: 56 },
    { id: 3, name: '周末活动群', avatar: '🎉', members: 32 },
  ])
  return (
    <div style={{ background: THEME.background, minHeight: '100vh', maxWidth: 430, margin: '0 auto', position: 'relative', overflow: 'hidden' }}>
      <Header title="群聊" showBack />
      <div style={{ paddingTop: 44, background: THEME.white }}>
        {groups.map((group, index) => (
          <div key={group.id} style={{ minHeight: 56, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: index < groups.length - 1 ? `0.5px solid ${THEME.divider}` : 'none', cursor: 'pointer' }}>
            <div style={{ width: 40, height: 40, borderRadius: 6, background: THEME.lightGray, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>{group.avatar}</div>
            <div style={{ flex: 1 }}>
              <span style={{ fontSize: 16 }}>{group.name}</span>
              <span style={{ fontSize: 12, color: THEME.textSecondary, marginLeft: 8 }}>{group.members}人</span>
            </div>
            <ChevronRight size={16} color={THEME.textSecondary} />
          </div>
        ))}
      </div>
    </div>
  )
}

function Tags() {
  const [tags] = useState(['家人', '同事', '同学', '朋友', '客户'])
  return (
    <div style={{ background: THEME.background, minHeight: '100vh', maxWidth: 430, margin: '0 auto', position: 'relative', overflow: 'hidden' }}>
      <Header title="标签" showBack />
      <div style={{ paddingTop: 44, background: THEME.white }}>
        {tags.map((tag, index) => (
          <div key={tag} style={{ minHeight: 44, padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: index < tags.length - 1 ? `0.5px solid ${THEME.divider}` : 'none', cursor: 'pointer' }}>
            <span style={{ fontSize: 16 }}>{tag}</span>
            <ChevronRight size={16} color={THEME.textSecondary} />
          </div>
        ))}
      </div>
    </div>
  )
}

function OfficialAccounts() {
  const [accounts] = useState([
    { id: 1, name: '人民日报', avatar: '📰', desc: '人民日报官方公众号' },
    { id: 2, name: '丁香医生', avatar: '🏥', desc: '靠谱的健康科普' },
    { id: 3, name: '36氪', avatar: '💡', desc: '让一部分人先看到未来' },
  ])
  return (
    <div style={{ background: THEME.background, minHeight: '100vh', maxWidth: 430, margin: '0 auto', position: 'relative', overflow: 'hidden' }}>
      <Header title="公众号" showBack />
      <div style={{ paddingTop: 44, background: THEME.white }}>
        {accounts.map((account, index) => (
          <div key={account.id} style={{ minHeight: 56, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: index < accounts.length - 1 ? `0.5px solid ${THEME.divider}` : 'none', cursor: 'pointer' }}>
            <div style={{ width: 40, height: 40, borderRadius: 6, background: THEME.lightGray, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>{account.avatar}</div>
            <div style={{ flex: 1 }}>
              <span style={{ fontSize: 16 }}>{account.name}</span>
              <div style={{ fontSize: 12, color: THEME.textSecondary, marginTop: 2 }}>{account.desc}</div>
            </div>
            <ChevronRight size={16} color={THEME.textSecondary} />
          </div>
        ))}
      </div>
    </div>
  )
}

function Favorites() {
  const [items] = useState([
    { id: 1, type: 'text', content: '重要的会议记录...', time: '昨天' },
    { id: 2, type: 'image', content: '📷 风景照片', time: '3天前' },
    { id: 3, type: 'link', content: 'https://example.com/article', time: '1周前' },
  ])
  return (
    <div style={{ background: THEME.background, minHeight: '100vh', maxWidth: 430, margin: '0 auto', position: 'relative', overflow: 'hidden' }}>
      <Header title="收藏" showBack />
      <div style={{ paddingTop: 44 }}>
        <div style={{ margin: '8px 12px', background: THEME.white, borderRadius: 6, padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Search size={16} color={THEME.textSecondary} />
          <input type="text" placeholder="搜索" style={{ flex: 1, border: 'none', outline: 'none', fontSize: 14, background: 'transparent' }} />
        </div>
        <div style={{ background: THEME.white }}>
          {items.map((item, index) => (
            <div key={item.id} style={{ minHeight: 56, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: index < items.length - 1 ? `0.5px solid ${THEME.divider}` : 'none', cursor: 'pointer' }}>
              <div style={{ width: 40, height: 40, borderRadius: 6, background: THEME.lightGray, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>
                {item.type === 'text' ? <FileText size={18} /> : item.type === 'image' ? <Image size={18} /> : <Globe size={18} />}
              </div>
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: 15 }}>{item.content}</span>
                <div style={{ fontSize: 12, color: THEME.textSecondary, marginTop: 2 }}>{item.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function Cards() {
  const [cards] = useState([
    { id: 1, name: '交通银行', type: '储蓄卡', number: '**** 8888' },
    { id: 2, name: '招商银行', type: '信用卡', number: '**** 6666' },
  ])
  return (
    <div style={{ background: THEME.background, minHeight: '100vh', maxWidth: 430, margin: '0 auto', position: 'relative', overflow: 'hidden' }}>
      <Header title="卡包" showBack />
      <div style={{ paddingTop: 44 }}>
        <div style={{ padding: '16px' }}>
          <div style={{ background: 'linear-gradient(135deg, #1E88E5 0%, #1565C0 100%)', borderRadius: 12, padding: '20px', color: THEME.white, marginBottom: 12 }}>
            <div style={{ fontSize: 12, opacity: 0.8 }}>交通银行</div>
            <div style={{ fontSize: 18, marginTop: 12, letterSpacing: 2 }}>**** **** **** 8888</div>
            <div style={{ fontSize: 12, marginTop: 8, opacity: 0.8 }}>储蓄卡</div>
          </div>
          <div style={{ background: 'linear-gradient(135deg, #E53935 0%, #C62828 100%)', borderRadius: 12, padding: '20px', color: THEME.white }}>
            <div style={{ fontSize: 12, opacity: 0.8 }}>招商银行</div>
            <div style={{ fontSize: 18, marginTop: 12, letterSpacing: 2 }}>**** **** **** 6666</div>
            <div style={{ fontSize: 12, marginTop: 8, opacity: 0.8 }}>信用卡</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Emotions() {
  const [packs] = useState([
    { id: 1, name: '经典表情', emoji: '😀', count: 128 },
    { id: 2, name: '可爱猫咪', emoji: '🐱', count: 64 },
    { id: 3, name: '搞笑动物', emoji: '🐶', count: 96 },
  ])
  return (
    <div style={{ background: THEME.background, minHeight: '100vh', maxWidth: 430, margin: '0 auto', position: 'relative', overflow: 'hidden' }}>
      <Header title="表情" showBack />
      <div style={{ paddingTop: 44, background: THEME.white }}>
        {packs.map((pack, index) => (
          <div key={pack.id} style={{ minHeight: 56, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: index < packs.length - 1 ? `0.5px solid ${THEME.divider}` : 'none', cursor: 'pointer' }}>
            <div style={{ width: 48, height: 48, borderRadius: 6, background: THEME.lightGray, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>{pack.emoji}</div>
            <div style={{ flex: 1 }}>
              <span style={{ fontSize: 16 }}>{pack.name}</span>
              <div style={{ fontSize: 12, color: THEME.textSecondary, marginTop: 2 }}>{pack.count} 个表情</div>
            </div>
            <ChevronRight size={16} color={THEME.textSecondary} />
          </div>
        ))}
      </div>
    </div>
  )
}

function ProfileEdit() {
  return (
    <div style={{ background: THEME.background, minHeight: '100vh', maxWidth: 430, margin: '0 auto', position: 'relative', overflow: 'hidden' }}>
      <Header title="个人信息" showBack />
      <div style={{ paddingTop: 44 }}>
        <div style={{ background: THEME.white }}>
          {[
            { label: '头像', value: '👤' },
            { label: '昵称', value: '微信用户' },
            { label: '微信号', value: 'wechat_user_2024' },
            { label: '我的二维码', value: '' },
            { label: '更多', value: '' },
          ].map((item, index) => (
            <div key={item.label} style={{ minHeight: 44, padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: index < 4 ? `0.5px solid ${THEME.divider}` : 'none', cursor: 'pointer' }}>
              <span style={{ fontSize: 16 }}>{item.label}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {item.value && <span style={{ fontSize: 14, color: THEME.textSecondary }}>{item.value}</span>}
                <ChevronRight size={16} color={THEME.textSecondary} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function UsersIcon({ size, color }) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>)
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MessageList />} />
        <Route path="/chat/:id" element={<ChatDetail />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/discover" element={<Discover />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/nearby" element={<Nearby />} />
        <Route path="/moments" element={<Moments />} />
        <Route path="/scan" element={<Scan />} />
        <Route path="/shake" element={<Shake />} />
        <Route path="/browse" element={<GenericPage title="看一看" icon="👀" description="看看朋友们都在关注什么" />} />
        <Route path="/search-feature" element={<GenericPage title="搜一搜" icon="🔍" description="搜文章、搜公众号、搜小程序" />} />
        <Route path="/shopping" element={<GenericPage title="购物" icon="🛒" description="京东购物，优惠多多" />} />
        <Route path="/games" element={<GenericPage title="游戏" icon="🎮" description="微信小游戏，休闲娱乐" />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/services" element={<Services />} />
        <Route path="/new-friends" element={<NewFriends />} />
        <Route path="/group-chats" element={<GroupChats />} />
        <Route path="/tags" element={<Tags />} />
        <Route path="/official-accounts" element={<OfficialAccounts />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/cards" element={<Cards />} />
        <Route path="/emotions" element={<Emotions />} />
        <Route path="/profile-edit" element={<ProfileEdit />} />
        <Route path="/generic/:id" element={<GenericPage title="功能" icon="⚙️" description="功能开发中..." />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
