import { useState, useEffect } from 'react'
import { View, Text, Input, ScrollView, Button } from '@tarojs/components'
import Taro from '@tarojs/taro'
import './index.css'

export default function Index() {
  const [messages, setMessages] = useState<any[]>([
    { role: 'assistant', content: '你好！我是你的AI助手 ✨\n有什么可以帮你的吗？' }
  ])
  const [inputValue, setInputValue] = useState('')
  const [loading, setLoading] = useState(false)
  const [openid, setOpenid] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    // Check for existing login on mount
    const savedOpenid = Taro.getStorageSync('openid')
    if (savedOpenid) {
      setOpenid(savedOpenid)
      setIsLoggedIn(true)
      fetchHistory(savedOpenid)
    } else if (process.env.TARO_ENV === 'h5') {
      const mockId = 'h5-mock-openid'
      setOpenid(mockId)
      setIsLoggedIn(true)
      Taro.setStorageSync('openid', mockId)
      fetchHistory(mockId)
    }
  }, [])

  const fetchHistory = async (id: string) => {
    try {
      const baseUrl = process.env.TARO_ENV === 'h5' ? '' : 'http://localhost:8577'
      const res = await Taro.request({
        url: `${baseUrl}/api/chat/history?openid=${id}`,
        method: 'GET'
      })

      if (res.data && Array.isArray(res.data)) {
        const historyMsgs = res.data.reverse().flatMap((item: any) => [
          { role: 'user', content: item.userMessage },
          { role: 'assistant', content: item.aiResponse }
        ])
        if (historyMsgs.length > 0) {
          setMessages([
            { role: 'assistant', content: '你好！欢迎回来 ✨\n这是我们的聊天历史：' },
            ...historyMsgs
          ])
        }
      }
    } catch (error) {
      console.error('Failed to fetch history', error)
    }
  }

  const performLogin = async () => {
    if (process.env.TARO_ENV === 'weapp') {
      return new Promise<boolean>((resolve) => {
        try {
          Taro.login({
            success: function (res) {
              if (res.code) {
                console.log('Login code:', res.code)
                // In a real app, exchange res.code for openid via backend
                const mockId = 'mock-openid'
                setOpenid(mockId)
                setIsLoggedIn(true)
                Taro.setStorageSync('openid', mockId)
                Taro.showToast({
                  title: '登录成功',
                  icon: 'success',
                  duration: 1500
                })
                resolve(true)
              } else {
                resolve(false)
              }
            },
            fail: function (err) {
              console.error('Taro.login failed', err)
              const guestId = 'guest-openid'
              setOpenid(guestId)
              setIsLoggedIn(true)
              Taro.setStorageSync('openid', guestId)
              resolve(false)
            }
          })
        } catch (e) {
          console.error('Taro.login exception', e)
          const guestId = 'guest-openid'
          setOpenid(guestId)
          setIsLoggedIn(true)
          Taro.setStorageSync('openid', guestId)
          resolve(false)
        }
      })
    } else {
      setIsLoggedIn(true)
      return Promise.resolve(true)
    }
  }

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return

    // Trigger login on first message if not logged in
    if (!isLoggedIn) {
      Taro.showLoading({ title: '登录中...' })
      const loginSuccess = await performLogin()
      Taro.hideLoading()
      if (!loginSuccess && process.env.TARO_ENV === 'weapp') {
        return // Stop if login failed and we are in weapp
      }
    }

    const userMsg = { role: 'user', content: text }
    setMessages(prev => [...prev, userMsg])
    setInputValue('')
    setLoading(true)

    try {
      const baseUrl = process.env.TARO_ENV === 'h5' ? '' : 'http://localhost:8577'
      
      const res = await Taro.request({
        url: `${baseUrl}/api/chat/send`,
        method: 'POST',
        data: {
          openid: openid || 'guest-openid', // Fallback
          message: text
        },
        header: {
          'content-type': 'application/json'
        }
      })

      if (res.data && res.data.response) {
         setMessages(prev => [...prev, { role: 'assistant', content: res.data.response }])
      } else {
         setMessages(prev => [...prev, { role: 'assistant', content: '抱歉，我好像断线了，请稍后再试。' }])
      }

    } catch (error) {
      console.error(error)
      setMessages(prev => [...prev, { role: 'assistant', content: '网络出错了，请检查连接。' }])
    } finally {
      setLoading(false)
    }
  }

  const handleSend = () => {
    sendMessage(inputValue)
  }

  return (
    <View className='chat-container'>
      {/* Header */}
      <View className='chat-header'>
        <Text className='header-title'>Chat AI</Text>
        <View className='header-status'>
          <View className='status-dot'></View>
          <Text className='status-text'>在线</Text>
        </View>
      </View>

      {/* Messages */}
      <ScrollView
        scrollY
        className='messages-container'
        scrollIntoView={`msg-${messages.length - 1}`}
      >
        {messages.map((msg, index) => (
          <View key={index} id={`msg-${index}`} className={`message-wrapper ${msg.role === 'user' ? 'user' : 'assistant'}`}>
             <View className={`message-bubble ${msg.role === 'user' ? 'user-bubble' : 'assistant-bubble'}`}>
               <Text className='message-text'>{msg.content}</Text>
             </View>
          </View>
        ))}
        {loading && (
          <View className='message-wrapper assistant'>
            <View className='message-bubble assistant-bubble typing'>
               <View className='typing-indicator'>
                 <View className='dot'></View>
                 <View className='dot'></View>
                 <View className='dot'></View>
               </View>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Topic Suggestions */}
      {messages.length <= 2 && (
        <View className='suggestions-container'>
           <Text className='suggestions-title'>💡 试试这些话题</Text>
           <View className='suggestions-list'>
              {['今天天气不错', '讲个笑话', '心情不好怎么办'].map((topic, i) => (
                <View key={i} className='suggestion-chip' onClick={() => setInputValue(topic)}>
                   <Text className='suggestion-text'>{topic}</Text>
                </View>
              ))}
           </View>
        </View>
      )}

      {/* Input Area */}
      <View className='input-container'>
        <View className='input-wrapper'>
          <Input
            className='chat-input'
            placeholder='说点什么...'
            placeholderClass='input-placeholder'
            value={inputValue}
            onInput={e => setInputValue(e.detail.value)}
            onConfirm={handleSend}
          />
          <Button
            className={`send-button ${inputValue.trim() ? 'active' : ''}`}
            onClick={handleSend}
            disabled={loading}
          >
            {loading ? '...' : '发送'}
          </Button>
        </View>
      </View>
    </View>
  )
}
