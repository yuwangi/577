import { View, Text, Image } from '@tarojs/components'
import { useState } from 'react'
import './index.css'

export default function Profile() {
  const [achievements] = useState([
    { title: '初次见面', desc: '完成第一次对话', icon: '👋', unlocked: true },
    { title: '好奇宝宝', desc: '提问超过10次', icon: '🤔', unlocked: true },
    { title: '夜猫子', desc: '深夜进行对话', icon: '🌙', unlocked: false },
    { title: '话题王', desc: '解锁所有话题', icon: '👑', unlocked: false },
  ])

  return (
    <View className='flex flex-col min-h-screen bg-cream p-4'>
      <View className='bg-white rounded-2xl p-6 mb-6 shadow-sm flex items-center'>
        <View className='w-16 h-16 bg-peach rounded-full flex items-center justify-center mr-4'>
           <Text className='text-2xl'>👤</Text>
        </View>
        <View>
          <Text className='text-lg font-bold text-gray-800 block'>微信用户</Text>
          <Text className='text-sm text-gray-500'>成就点数: 200</Text>
        </View>
      </View>

      <Text className='text-lg font-bold text-gray-800 mb-4 block'>我的成就</Text>
      
      <View className='grid grid-cols-2 gap-4'>
        {achievements.map((item, index) => (
          <View key={index} className={`p-4 rounded-xl shadow-sm ${item.unlocked ? 'bg-white' : 'bg-gray-100 opacity-70'}`}>
             <View className='flex justify-between items-start mb-2'>
                <Text className='text-2xl'>{item.icon}</Text>
                {item.unlocked && <Text className='text-xs text-peach font-bold'>已解锁</Text>}
             </View>
             <Text className='text-md font-bold text-gray-800 block mb-1'>{item.title}</Text>
             <Text className='text-xs text-gray-500'>{item.desc}</Text>
          </View>
        ))}
      </View>
    </View>
  )
}
