import { useState, useEffect, useRef } from 'react'
import { Typography, Card, Button, Radio, Space, Tag, message } from 'antd'
import { motion, AnimatePresence } from 'framer-motion'
import { CrownOutlined, StarOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons'
import { create, all } from 'mathjs'

const { Title, Paragraph, Text } = Typography

// 配置数学库
const config = { }
const math = create(all, config)

// 颜色映射
const colorMap = {
  red: '#e74c3c',
  blue: '#3498db',
  yellow: '#f1c40f',
  green: '#2ecc71',
  purple: '#9b59b6',
  orange: '#e67e22'
}

// 图案预设
const patternPresets = [
  {
    id: 'color-2',
    title: '双色交替',
    type: 'color',
    pattern: ['red', 'blue', 'red', 'blue', null, 'blue'],
    options: ['red', 'blue', 'yellow'],
    answer: 'red',
    hint: '红、蓝、红、蓝...下一个是什么颜色？'
  },
  {
    id: 'color-3',
    title: '三色循环',
    type: 'color',
    pattern: ['red', 'blue', 'yellow', 'red', 'blue', null],
    options: ['yellow', 'green', 'blue'],
    answer: 'yellow',
    hint: '红、蓝、黄、红、蓝...下一个是什么？'
  },
  {
    id: 'number-add',
    title: '数字递增',
    type: 'number',
    pattern: [2, 4, 6, null, 10],
    options: [7, 8, 9],
    answer: 8,
    hint: '2、4、6...每次加几？'
  },
  {
    id: 'number-add2',
    title: '数字递增2',
    type: 'number',
    pattern: [3, 6, 9, null, 15],
    options: [10, 11, 12],
    answer: 12,
    hint: '3、6、9...每次加几？'
  },
  {
    id: 'color-AB',
    title: 'ABAB规律',
    type: 'color',
    pattern: ['green', 'purple', 'green', null, 'green', 'purple'],
    options: ['green', 'purple', 'blue'],
    answer: 'purple',
    hint: '绿、紫、绿...下一个是？'
  }
]

const MagicNecklaceTutorial = () => {
  const [currentLevel, setCurrentLevel] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [feedback, setFeedback] = useState(null)
  const [showMagic, setShowMagic] = useState(false)
  const [princessMood, setPrincessMood] = useState('waiting')
  const [necklaceShine, setNecklaceShine] = useState(false)
  const [showHint, setShowHint] = useState(false)
  
  const successAudioRef = useRef(null)
  const failAudioRef = useRef(null)

  const currentPreset = patternPresets[currentLevel]

  // 初始化音频
  useEffect(() => {
    // 创建简单的音频反馈
    const createTone = (frequency, duration) => {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)()
      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()
      
      oscillator.connect(gainNode)
      gainNode.connect(audioContext.destination)
      
      oscillator.frequency.value = frequency
      oscillator.type = 'sine'
      
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration)
      
      oscillator.start(audioContext.currentTime)
      oscillator.stop(audioContext.currentTime + duration)
    }

    successAudioRef.current = () => {
      createTone(523.25, 0.1) // C5
      setTimeout(() => createTone(659.25, 0.1), 100) // E5
      setTimeout(() => createTone(783.99, 0.2), 200) // G5
    }

    failAudioRef.current = () => {
      createTone(200, 0.3)
      setTimeout(() => createTone(150, 0.4), 200)
    }

    return () => {
      // 清理音频上下文
    }
  }, [])

  const handleSelectAnswer = (answer) => {
    if (feedback) return
    setSelectedAnswer(answer)
  }

  const handleSubmit = () => {
    if (!selectedAnswer) {
      message.warning('请先选择一颗宝石！')
      return
    }

    if (selectedAnswer === currentPreset.answer) {
      setFeedback('correct')
      setShowMagic(true)
      setPrincessMood('happy')
      setNecklaceShine(true)
      if (successAudioRef.current) {
        successAudioRef.current()
      }
      message.success('太棒了！项链被修复了！')
    } else {
      setFeedback('wrong')
      setPrincessMood('sad')
      setNecklaceShine(false)
      if (failAudioRef.current) {
        failAudioRef.current()
      }
      message.error('宝石不匹配哦，再想想规律吧！')
    }
  }

  const handleNextLevel = () => {
    setCurrentLevel((prev) => (prev + 1) % patternPresets.length)
    setSelectedAnswer(null)
    setFeedback(null)
    setShowMagic(false)
    setPrincessMood('waiting')
    setNecklaceShine(false)
    setShowHint(false)
  }

  const handleRetry = () => {
    setSelectedAnswer(null)
    setFeedback(null)
    setPrincessMood('waiting')
  }

  const getPrincessMessage = () => {
    if (princessMood === 'waiting') {
      return '我的项链有魔法，需要魔法宝石来修复，谁能帮我找到正确的规律？'
    }
    if (princessMood === 'happy') {
      return '太神奇了！谢谢你帮我修复了魔法项链！✨'
    }
    if (princessMood === 'sad') {
      return '嗯...这个宝石好像不太对，再想想规律吧！💭'
    }
    return ''
  }

  const renderNecklace = () => {
    return (
      <motion.div 
        className="necklace-container"
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '30px 20px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '20px',
          margin: '20px 0',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* 魔法光芒效果 */}
        <AnimatePresence>
          {necklaceShine && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1.2 }}
              exit={{ opacity: 0 }}
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '400px',
                height: '100px',
                background: 'radial-gradient(ellipse, rgba(255,215,0,0.6) 0%, transparent 70%)',
                pointerEvents: 'none'
              }}
            />
          )}
        </AnimatePresence>

        {/* 项链绳子 */}
        <svg width="100%" height="120" style={{ position: 'absolute', top: 0, left: 0 }}>
          <path
            d="M 50 60 Q 200 100 350 60"
            stroke="#8B4513"
            strokeWidth="4"
            fill="none"
          />
        </svg>

        {/* 宝石珠子 */}
        <div style={{ display: 'flex', gap: '8px', position: 'relative', zIndex: 1 }}>
          {currentPreset.pattern.map((item, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: index * 0.1, type: 'spring', stiffness: 200 }}
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                background: item === null 
                  ? 'rgba(255,255,255,0.3)' 
                  : currentPreset.type === 'color'
                    ? colorMap[item]
                    : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: item === null 
                  ? '0 0 20px rgba(255,255,255,0.5), inset 0 0 20px rgba(255,255,255,0.2)' 
                  : '0 4px 8px rgba(0,0,0,0.2)',
                border: item === null ? '3px dashed rgba(255,255,255,0.5)' : 'none',
                cursor: item === null && !feedback ? 'pointer' : 'default',
                transition: 'all 0.3s ease'
              }}
            >
              {currentPreset.type === 'number' && item !== null && (
                <Text strong style={{ color: 'white', fontSize: '18px' }}>
                  {item}
                </Text>
              )}
              {item === null && selectedAnswer && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  style={{
                    fontSize: '24px'
                  }}
                >
                  {currentPreset.type === 'color' ? '💎' : selectedAnswer}
                </motion.span>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    )
  }

  const renderGemOptions = () => {
    return (
      <div style={{ marginTop: '24px' }}>
        <Text strong style={{ fontSize: '16px', display: 'block', marginBottom: '12px' }}>
          🎀 请选择正确的宝石来完成项链：
        </Text>
        <Space size="large" wrap style={{ justifyContent: 'center' }}>
          {currentPreset.options.map((option, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: feedback ? 1 : 1.1 }}
              whileTap={{ scale: feedback ? 1 : 0.95 }}
              onClick={() => handleSelectAnswer(option)}
              style={{
                padding: '16px 24px',
                borderRadius: '12px',
                background: selectedAnswer === option 
                  ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
                  : 'white',
                border: `3px solid ${selectedAnswer === option ? '#667eea' : '#e0e0e0'}`,
                cursor: feedback ? 'not-allowed' : 'pointer',
                boxShadow: selectedAnswer === option 
                  ? '0 4px 12px rgba(102, 126, 234, 0.4)' 
                  : '0 2px 8px rgba(0,0,0,0.1)',
                transition: 'all 0.3s ease'
              }}
            >
              {currentPreset.type === 'color' ? (
                <>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      background: colorMap[option],
                      margin: '0 auto 8px',
                      boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                    }}
                  />
                  <Text style={{ color: selectedAnswer === option ? 'white' : '#333' }}>
                    {option === 'red' ? '红宝石' : 
                     option === 'blue' ? '蓝宝石' : 
                     option === 'yellow' ? '黄宝石' :
                     option === 'green' ? '绿宝石' :
                     option === 'purple' ? '紫宝石' : '橙宝石'}
                  </Text>
                </>
              ) : (
                <Text 
                  strong 
                  style={{ 
                    fontSize: '24px',
                    color: selectedAnswer === option ? 'white' : '#333' 
                  }}
                >
                  {option}
                </Text>
              )}
            </motion.div>
          ))}
        </Space>
      </div>
    )
  }

  return (
    <div>
      <Title level={4}>
        <CrownOutlined style={{ color: '#667eea' }} /> 
        规律王国的"魔法项链"
      </Title>
      <Paragraph>
        在小公主的化妆镜前，有一条神奇的魔法项链！但项链上断了一颗宝石，
        请你找出规律，帮公主修复这条魔法项链吧！
      </Paragraph>

      {/* 关卡指示 */}
      <div style={{ marginBottom: '16px' }}>
        <Space>
          <Tag color="purple">第 {currentLevel + 1} 关</Tag>
          <Tag icon={<StarOutlined />} color="gold">{currentPreset.title}</Tag>
        </Space>
      </div>

      {/* 公主对话框 */}
      <motion.div
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        style={{
          background: 'linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%)',
          padding: '20px',
          borderRadius: '16px',
          marginBottom: '20px',
          position: 'relative'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <motion.div
            animate={{
              rotate: princessMood === 'happy' ? [0, -10, 10, 0] : 0,
              scale: princessMood === 'happy' ? [1, 1.1, 1] : 1
            }}
            style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #fd79a8 0%, #e84393 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '32px',
              boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
            }}
          >
            👸
          </motion.div>
          <div style={{ flex: 1 }}>
            <Text strong style={{ fontSize: '14px', color: '#666' }}>小公主说：</Text>
            <Paragraph style={{ margin: 0, fontSize: '16px' }}>
              {getPrincessMessage()}
            </Paragraph>
          </div>
        </div>
      </motion.div>

      {/* 项链展示 */}
      {renderNecklace()}

      {/* 宝石选项 */}
      {renderGemOptions()}

      {/* 提示按钮 */}
      {!showHint && !feedback && (
        <Button 
          type="link" 
          onClick={() => setShowHint(true)}
          style={{ marginTop: '16px' }}
        >
          💡 需要提示吗？
        </Button>
      )}

      <AnimatePresence>
        {showHint && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              background: '#fff3cd',
              padding: '12px 16px',
              borderRadius: '8px',
              marginTop: '12px',
              borderLeft: '4px solid #ffc107'
            }}
          >
            <Text>💡 {currentPreset.hint}</Text>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 操作按钮 */}
      <div style={{ marginTop: '24px', textAlign: 'center' }}>
        <Space size="large">
          {!feedback ? (
            <Button 
              type="primary" 
              size="large" 
              onClick={handleSubmit}
              disabled={!selectedAnswer}
              style={{ 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                border: 'none'
              }}
            >
              ✨ 确认修复
            </Button>
          ) : feedback === 'correct' ? (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              style={{ textAlign: 'center' }}
            >
              <CheckCircleOutlined style={{ fontSize: '48px', color: '#52c41a' }} />
              <div style={{ marginTop: '8px' }}>
                <Button 
                  type="primary" 
                  size="large" 
                  onClick={handleNextLevel}
                  style={{ 
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    border: 'none'
                  }}
                >
                  下一关 →
                </Button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              style={{ textAlign: 'center' }}
            >
              <CloseCircleOutlined style={{ fontSize: '48px', color: '#ff4d4f' }} />
              <div style={{ marginTop: '8px' }}>
                <Space>
                  <Button size="large" onClick={handleRetry}>
                    再试一次
                  </Button>
                  <Button 
                    type="primary" 
                    size="large" 
                    onClick={handleNextLevel}
                  >
                    跳过这关
                  </Button>
                </Space>
              </div>
            </motion.div>
          )}
        </Space>
      </div>

      {/* 关卡进度 */}
      <div style={{ marginTop: '32px', textAlign: 'center' }}>
        <Text type="secondary">关卡进度</Text>
        <div style={{ marginTop: '8px' }}>
          {patternPresets.map((_, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.2 }}
              onClick={() => {
                setCurrentLevel(index)
                setSelectedAnswer(null)
                setFeedback(null)
                setShowMagic(false)
                setPrincessMood('waiting')
                setNecklaceShine(false)
                setShowHint(false)
              }}
              style={{
                display: 'inline-block',
                width: '30px',
                height: '30px',
                borderRadius: '50%',
                background: index === currentLevel 
                  ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
                  : '#e0e0e0',
                margin: '0 4px',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              <Text style={{ 
                color: index === currentLevel ? 'white' : '#666',
                lineHeight: '30px'
              }}>
                {index + 1}
              </Text>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 样式 */}
      <style>{`
        .necklace-container {
          min-height: 150px;
        }
      `}</style>
    </div>
  )
}

export default MagicNecklaceTutorial
