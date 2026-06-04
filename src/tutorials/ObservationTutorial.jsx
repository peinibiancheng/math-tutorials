import { useState } from 'react'
import { Button, Typography, Segmented, Card, Result, Tag, Space } from 'antd'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckOutlined, CloseOutlined } from '@ant-design/icons'

const { Title, Paragraph, Text } = Typography

const ObservationTutorial = () => {
  const [activeTab, setActiveTab] = useState('识别')
  const [score, setScore] = useState(0)
  const [totalAttempts, setTotalAttempts] = useState(0)

  // 视角识别游戏状态
  const [currentShape, setCurrentShape] = useState(null)
  const [selectedView, setSelectedView] = useState(null)
  const [viewFeedback, setViewFeedback] = useState(null)

  // 三视图挑战状态
  const [challengeShapes] = useState([
    { id: 1, front: '□', side: '▭', top: '□', name: '正方体' },
    { id: 2, front: '▭', side: '▭', top: '▭', name: '长方体' },
    { id: 3, front: '△', side: '▭', top: '△', name: '三棱柱' },
    { id: 4, front: '○', side: '▭', top: '○', name: '圆柱体' },
    { id: 5, front: '◇', side: '▭', top: '◇', name: '四棱锥' },
  ])
  const [currentChallenge, setCurrentChallenge] = useState(0)
  const [challengeAnswers, setChallengeAnswers] = useState({ front: null, side: null, top: null })
  const [challengeFeedback, setChallengeFeedback] = useState(null)

  const viewOptions = [
    { id: 'front', name: '正面', icon: '⬆️', description: '从前面看' },
    { id: 'side', name: '侧面', icon: '➡️', description: '从侧面看' },
    { id: 'top', name: '上面', icon: '⬇️', description: '从上面看' },
  ]

  const shapeViews = {
    cube: {
      front: { emoji: '⬜', name: '正方形', color: '#1890ff' },
      side: { emoji: '⬜', name: '正方形', color: '#1890ff' },
      top: { emoji: '⬜', name: '正方形', color: '#1890ff' },
    },
    box: {
      front: { emoji: '▭', name: '长方形', color: '#52c41a' },
      side: { emoji: '▭', name: '长方形', color: '#52c41a' },
      top: { emoji: '▭', name: '长方形', color: '#52c41a' },
    },
    prism: {
      front: { emoji: '△', name: '三角形', color: '#faad14' },
      side: { emoji: '▭', name: '长方形', color: '#faad14' },
      top: { emoji: '△', name: '三角形', color: '#faad14' },
    },
    cylinder: {
      front: { emoji: '○', name: '圆形', color: '#ff4d4f' },
      side: { emoji: '▭', name: '长方形', color: '#ff4d4f' },
      top: { emoji: '○', name: '圆形', color: '#ff4d4f' },
    },
    pyramid: {
      front: { emoji: '◇', name: '菱形', color: '#722ed1' },
      side: { emoji: '△', name: '三角形', color: '#722ed1' },
      top: { emoji: '◇', name: '菱形', color: '#722ed1' },
    },
  }

  const shapes = [
    { id: 'cube', name: '正方体', emoji: '🧊', description: '六个面都是正方形' },
    { id: 'box', name: '长方体', emoji: '📦', description: '六个面都是长方形' },
    { id: 'prism', name: '三棱柱', emoji: '🔺', description: '有两个三角形底面' },
    { id: 'cylinder', name: '圆柱体', emoji: '🫙', description: '上下两个圆形底面' },
    { id: 'pyramid', name: '四棱锥', emoji: '⛰️', description: '底面是正方形' },
  ]

  const initShape = () => {
    const randomShape = shapes[Math.floor(Math.random() * shapes.length)]
    setCurrentShape(randomShape)
    setSelectedView(null)
    setViewFeedback(null)
  }

  const checkView = (viewId) => {
    setTotalAttempts(prev => prev + 1)
    setSelectedView(viewId)
    setViewFeedback('correct')
    setScore(prev => prev + 1)
  }

  const checkChallenge = () => {
    setTotalAttempts(prev => prev + 1)
    const correct = challengeShapes[currentChallenge]
    const isCorrect = 
      challengeAnswers.front === correct.front &&
      challengeAnswers.side === correct.side &&
      challengeAnswers.top === correct.top

    setChallengeFeedback(isCorrect ? 'correct' : 'wrong')
    if (isCorrect) {
      setScore(prev => prev + 1)
    }
  }

  const nextChallenge = () => {
    if (currentChallenge < challengeShapes.length - 1) {
      setCurrentChallenge(prev => prev + 1)
      setChallengeAnswers({ front: null, side: null, top: null })
      setChallengeFeedback(null)
    } else {
      setCurrentChallenge(0)
      setChallengeAnswers({ front: null, side: null, top: null })
      setChallengeFeedback(null)
    }
  }

  const viewOptionsForChallenge = ['□', '▭', '△', '○', '◇']

  const tabs = [
    { label: '🔍 视角识别', value: '识别' },
    { label: '📐 三视图挑战', value: '挑战' },
  ]

  return (
    <div>
      <Title level={4}>观察物体</Title>
      <Paragraph>
        从不同角度观察物体，会看到不同的形状。学会从正面、侧面和上面观察物体！
      </Paragraph>

      <Segmented
        options={tabs}
        value={activeTab}
        onChange={setActiveTab}
        style={{ marginBottom: 24 }}
        block
      />

      {/* 视角识别 */}
      {activeTab === '识别' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Card
            title="🔍 选择观察视角"
            extra={
              <Button onClick={initShape} size="small">
                换一个物体
              </Button>
            }
          >
            {!currentShape && (
              <div style={{ textAlign: 'center', padding: 40 }}>
                <Text type="secondary">点击上方按钮开始游戏</Text>
              </div>
            )}

            {currentShape && (
              <>
                <div style={{ textAlign: 'center', marginBottom: 24 }}>
                  <div style={{ fontSize: 80, marginBottom: 16 }}>{currentShape.emoji}</div>
                  <Title level={3}>{currentShape.name}</Title>
                  <Paragraph type="secondary">{currentShape.description}</Paragraph>
                </div>

                <Paragraph style={{ marginBottom: 16 }}>
                  选择你看到的视角：
                </Paragraph>

                <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 24 }}>
                  {viewOptions.map(view => (
                    <motion.button
                      key={view.id}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => checkView(view.id)}
                      disabled={selectedView !== null}
                      style={{
                        padding: 16,
                        borderRadius: 12,
                        border: selectedView === view.id
                          ? `3px solid ${shapeViews[currentShape.id][view.id].color}`
                          : '2px solid #d9d9d9',
                        background: selectedView === view.id
                          ? `${shapeViews[currentShape.id][view.id].color}20`
                          : '#fff',
                        cursor: selectedView ? 'default' : 'pointer',
                        textAlign: 'center',
                        minWidth: 100,
                        boxShadow: selectedView === view.id
                          ? `0 4px 12px ${shapeViews[currentShape.id][view.id].color}30`
                          : '0 2px 8px rgba(0,0,0,0.1)'
                      }}
                    >
                      <div style={{ fontSize: 32, marginBottom: 8 }}>{view.icon}</div>
                      <Text strong>{view.name}</Text>
                      <div style={{ fontSize: 12, color: '#999', marginTop: 4 }}>{view.description}</div>
                    </motion.button>
                  ))}
                </div>

                {selectedView && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <Card
                      title="观察结果"
                      style={{ borderColor: shapeViews[currentShape.id][selectedView].color, borderWidth: 2 }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
                        <div style={{ fontSize: 64 }}>{shapeViews[currentShape.id][selectedView].emoji}</div>
                        <div>
                          <Text strong style={{ fontSize: 20 }}>
                            {shapeViews[currentShape.id][selectedView].name}
                          </Text>
                          <Paragraph>
                            从{viewOptions.find(v => v.id === selectedView)?.name}观察{currentShape.name}，看到的是{shapeViews[currentShape.id][selectedView].name}。
                          </Paragraph>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                )}
              </>
            )}
          </Card>
        </motion.div>
      )}

      {/* 三视图挑战 */}
      {activeTab === '挑战' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Card
            title={`📐 三视图挑战 - 第 ${currentChallenge + 1} / ${challengeShapes.length} 关`}
          >
            <Paragraph style={{ textAlign: 'center', marginBottom: 24 }}>
              根据给出的物体，选择正确的三视图：
            </Paragraph>

            <div style={{ textAlign: 'center', marginBottom: 24 }}>
              <div style={{ fontSize: 80, marginBottom: 16 }}>
                {shapes.find(s => s.name === challengeShapes[currentChallenge].name)?.emoji || '🧊'}
              </div>
              <Title level={3}>{challengeShapes[currentChallenge].name}</Title>
            </div>

            <div style={{ display: 'flex', gap: 24, justifyContent: 'center', marginBottom: 24 }}>
              {[{ view: 'front', label: '正面' }, { view: 'side', label: '侧面' }, { view: 'top', label: '上面' }].map(({ view, label }) => (
                <div key={view} style={{ textAlign: 'center' }}>
                  <Text type="secondary" style={{ display: 'block', marginBottom: 8 }}>{label}</Text>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
                    {viewOptionsForChallenge.map(option => (
                      <motion.button
                        key={option}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                          if (challengeFeedback === null) {
                            setChallengeAnswers(prev => ({ ...prev, [view]: option }))
                          }
                        }}
                        style={{
                          width: 60,
                          height: 60,
                          fontSize: 28,
                          borderRadius: 8,
                          border: challengeAnswers[view] === option
                            ? '3px solid #1890ff'
                            : '2px solid #d9d9d9',
                          background: challengeAnswers[view] === option
                            ? '#e6f7ff'
                            : '#fff',
                          cursor: challengeFeedback ? 'default' : 'pointer',
                          opacity: challengeFeedback !== null && 
                            challengeAnswers[view] !== challengeShapes[currentChallenge][view]
                            ? 0.5
                            : 1
                        }}
                      >
                        {option}
                      </motion.button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <Space size="middle" style={{ display: 'flex', justifyContent: 'center' }}>
              <Button
                type="primary"
                size="large"
                onClick={checkChallenge}
                disabled={!challengeAnswers.front || !challengeAnswers.side || !challengeAnswers.top || challengeFeedback !== null}
              >
                确认答案
              </Button>
            </Space>

            {challengeFeedback && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ marginTop: 24 }}
              >
                {challengeFeedback === 'correct' ? (
                  <Result
                    status="success"
                    title="🎉 回答正确！"
                    subTitle={`${challengeShapes[currentChallenge].name}的三视图选择正确！`}
                    icon={<CheckOutlined style={{ color: '#52c41a' }} />}
                    extra={
                      <Button type="primary" onClick={nextChallenge}>
                        {currentChallenge < challengeShapes.length - 1 ? '下一关' : '重新开始'}
                      </Button>
                    }
                  />
                ) : (
                  <Result
                    status="error"
                    title="再试一次"
                    subTitle={`正确答案：正面=${challengeShapes[currentChallenge].front}，侧面=${challengeShapes[currentChallenge].side}，上面=${challengeShapes[currentChallenge].top}`}
                    icon={<CloseOutlined style={{ color: '#ff4d4f' }} />}
                    extra={
                      <Button
                        type="primary"
                        onClick={() => {
                          setChallengeAnswers({ front: null, side: null, top: null })
                          setChallengeFeedback(null)
                        }}
                      >
                        重新答题
                      </Button>
                    }
                  />
                )}
              </motion.div>
            )}
          </Card>
        </motion.div>
      )}
    </div>
  )
}

export default ObservationTutorial
