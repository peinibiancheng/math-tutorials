import { useState, useRef } from 'react'
import { Button, Typography, Space, Result, Card, Segmented, Progress } from 'antd'
import { motion, useMotionValue, useTransform } from 'framer-motion'
import { CheckOutlined, CloseOutlined, AimOutlined } from '@ant-design/icons'

const { Title, Paragraph, Text } = Typography

const LengthUnitsTutorial = () => {
  const [activeTab, setActiveTab] = useState('认识')
  const [exerciseType, setExerciseType] = useState('conversion')
  const [score, setScore] = useState(0)
  const [totalAttempts, setTotalAttempts] = useState(0)

  // 换算练习状态
  const [numCm, setNumCm] = useState(150)
  const [userAnswer, setUserAnswer] = useState(null)
  const [feedback, setFeedback] = useState(null)

  // 单位选择状态
  const [quizQuestion, setQuizQuestion] = useState(0)
  const [quizAnswer, setQuizAnswer] = useState(null)

  // 测量游戏状态
  const [targetLength] = useState(Math.floor(Math.random() * 20) + 5)
  const [measuredValue, setMeasuredValue] = useState(0)
  const rulerRef = useRef(null)
  const rulerX = useMotionValue(0)

  const correctAnswerM = numCm / 100

  const quizQuestions = [
    { object: '蚂蚁', length: 1, unit: '厘米', options: ['厘米', '米'] },
    { object: '教室', length: 8, unit: '米', options: ['厘米', '米'] },
    { object: '铅笔', length: 20, unit: '厘米', options: ['厘米', '米'] },
    { object: '篮球场', length: 28, unit: '米', options: ['厘米', '米'] },
    { object: '手指宽度', length: 2, unit: '厘米', options: ['厘米', '米'] },
    { object: '房门', length: 2, unit: '米', options: ['厘米', '米'] },
  ]

  const checkConversion = () => {
    setTotalAttempts(prev => prev + 1)
    if (userAnswer === correctAnswerM) {
      setFeedback('correct')
      setScore(prev => prev + 1)
    } else {
      setFeedback('wrong')
    }
  }

  const resetConversion = () => {
    setNumCm(Math.floor(Math.random() * 300) + 50)
    setUserAnswer(null)
    setFeedback(null)
  }

  const nextQuiz = () => {
    if (quizAnswer === quizQuestions[quizQuestion].unit) {
      setScore(prev => prev + 1)
    }
    setTotalAttempts(prev => prev + 1)
    setQuizAnswer(null)
    if (quizQuestion < quizQuestions.length - 1) {
      setQuizQuestion(prev => prev + 1)
    } else {
      setQuizQuestion(quizQuestions.length)
    }
  }

  const resetQuiz = () => {
    setQuizQuestion(0)
    setQuizAnswer(null)
    setScore(0)
    setTotalAttempts(0)
  }

  const resetMeasurement = () => {
    setMeasuredValue(0)
    rulerX.set(0)
  }

  const tabs = [
    { label: '📏 认识单位', value: '认识' },
    { label: '🔄 换算练习', value: '换算' },
    { label: '📐 测量游戏', value: '测量' },
    { label: '❓ 单位选择', value: '选择' },
  ]

  return (
    <div>
      <Title level={4}>长度单位（厘米 / 米）</Title>
      <Paragraph>
        厘米和米是我们常用的长度单位。1米 = 100厘米，一起来学习吧！
      </Paragraph>

      <Segmented
        options={tabs}
        value={activeTab}
        onChange={setActiveTab}
        style={{ marginBottom: 24 }}
        block
      />

      <div style={{ marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
        <Text strong>学习进度：</Text>
        <Progress
          percent={Math.round((score / Math.max(totalAttempts, 1)) * 100)}
          size="small"
          style={{ width: 200 }}
          status={score >= totalAttempts && totalAttempts > 0 ? 'success' : 'active'}
        />
        <Text type="secondary">正确率 {totalAttempts > 0 ? Math.round((score / totalAttempts) * 100) : 0}%</Text>
      </div>

      {/* 认识单位 */}
      {activeTab === '认识' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <Card title="厘米和米对比" style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', gap: 40, justifyContent: 'center', padding: 20 }}>
              {/* 1厘米 */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                style={{ textAlign: 'center' }}
              >
                <div style={{
                  width: 100,
                  height: 20,
                  background: 'linear-gradient(90deg, #1890ff 0%, #69c0ff 100%)',
                  borderRadius: 4,
                  position: 'relative',
                  boxShadow: '0 2px 8px rgba(24, 144, 255, 0.3)'
                }}>
                  <Text style={{ position: 'absolute', top: -25, left: '50%', transform: 'translateX(-50%)', fontWeight: 'bold' }}>1厘米</Text>
                  {/* 刻度 */}
                  {[...Array(11)].map((_, i) => (
                    <div key={i} style={{
                      position: 'absolute',
                      left: i * 10,
                      top: i % 5 === 0 ? -6 : -3,
                      width: 1,
                      height: i % 5 === 0 ? 8 : 5,
                      background: '#fff'
                    }} />
                  ))}
                </div>
                <Text type="secondary" style={{ marginTop: 10, display: 'block' }}>约等于指甲宽度</Text>
              </motion.div>

              {/* 1米 */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.2 }}
                style={{ textAlign: 'center' }}
              >
                <div style={{
                  width: 300,
                  height: 20,
                  background: 'linear-gradient(90deg, #52c41a 0%, #95de64 100%)',
                  borderRadius: 4,
                  position: 'relative',
                  boxShadow: '0 2px 8px rgba(82, 196, 26, 0.3)'
                }}>
                  <Text style={{ position: 'absolute', top: -25, left: '50%', transform: 'translateX(-50%)', fontWeight: 'bold' }}>1米 = 100厘米</Text>
                  {/* 刻度 */}
                  {[...Array(11)].map((_, i) => (
                    <div key={i} style={{
                      position: 'absolute',
                      left: i * 30,
                      top: i % 5 === 0 ? -6 : -3,
                      width: 1,
                      height: i % 5 === 0 ? 8 : 5,
                      background: '#fff'
                    }} />
                  ))}
                </div>
                <Text type="secondary" style={{ marginTop: 10, display: 'block' }}>约等于课桌高度</Text>
              </motion.div>
            </div>
          </Card>

          <Card title="生活中的例子">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                style={{ padding: 16, background: '#f0f5ff', borderRadius: 8, border: '1px solid #adc6ff' }}
              >
                <Text strong style={{ color: '#1890ff' }}>📏 厘米 cm</Text>
                <Paragraph style={{ marginTop: 8 }}>
                  <ul style={{ margin: 0, paddingLeft: 20 }}>
                    <li>蚂蚁长度约 1cm</li>
                    <li>铅笔长度约 20cm</li>
                    <li>手机宽度约 8cm</li>
                  </ul>
                </Paragraph>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.02 }}
                style={{ padding: 16, background: '#f6ffed', borderRadius: 8, border: '1px solid #b7eb8f' }}
              >
                <Text strong style={{ color: '#52c41a' }}>📐 米 m</Text>
                <Paragraph style={{ marginTop: 8 }}>
                  <ul style={{ margin: 0, paddingLeft: 20 }}>
                    <li>房门高度约 2m</li>
                    <li>课桌高度约 1m</li>
                    <li>教室长度约 8m</li>
                  </ul>
                </Paragraph>
              </motion.div>
            </div>
          </Card>
        </motion.div>
      )}

      {/* 换算练习 */}
      {activeTab === '换算' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <Card title="单位换算练习">
            <Paragraph>
              将 <Text strong style={{ color: '#1890ff' }}>{numCm} 厘米</Text> 转换成米：
            </Paragraph>

            <div style={{ marginBottom: 24, padding: 24, background: '#f5f5f5', borderRadius: 8, textAlign: 'center' }}>
              <Space size="large" align="center">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 0.5 }}
                >
                  <Text strong style={{ fontSize: 48, color: '#1890ff' }}>{numCm}</Text>
                  <Text style={{ fontSize: 24 }}> cm</Text>
                </motion.div>

                <Text strong style={{ fontSize: 48 }}>=</Text>

                <div>
                  <input
                    type="number"
                    step="0.01"
                    value={userAnswer ?? ''}
                    onChange={(e) => setUserAnswer(e.target.value === '' ? null : parseFloat(e.target.value))}
                    placeholder="?"
                    style={{
                      width: 120,
                      height: 60,
                      fontSize: 32,
                      textAlign: 'center',
                      border: '2px solid #d9d9d9',
                      borderRadius: 8
                    }}
                  />
                  <Text style={{ fontSize: 24, marginLeft: 8 }}> m</Text>
                </div>
              </Space>
            </div>

            <Space size="middle">
              <Button
                type="primary"
                size="large"
                onClick={checkConversion}
                disabled={userAnswer === null}
              >
                检查答案
              </Button>
              <Button size="large" onClick={resetConversion}>
                换一题
              </Button>
            </Space>

            {feedback && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ marginTop: 24 }}
              >
                {feedback === 'correct' ? (
                  <Result
                    status="success"
                    title="太棒了！"
                    subTitle={`${numCm} cm = ${correctAnswerM} m`}
                    icon={<CheckOutlined style={{ color: '#52c41a' }} />}
                  />
                ) : (
                  <Result
                    status="error"
                    title="再试一次"
                    subTitle={`正确答案是 ${correctAnswerM} m`}
                    icon={<CloseOutlined style={{ color: '#ff4d4f' }} />}
                  />
                )}
              </motion.div>
            )}
          </Card>
        </motion.div>
      )}

      {/* 测量游戏 */}
      {activeTab === '测量' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <Card title="测量挑战" extra={<AimOutlined />}>
            <Paragraph>
              拖动尺子测量下面物体的长度，猜猜它有多长？
            </Paragraph>

            <div
              ref={rulerRef}
              style={{
                position: 'relative',
                height: 120,
                background: '#fafafa',
                borderRadius: 8,
                marginBottom: 20,
                overflow: 'hidden'
              }}
            >
              {/* 待测物体 */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                style={{
                  position: 'absolute',
                  left: 100,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: targetLength * 15,
                  height: 50,
                  background: 'linear-gradient(180deg, #ffa94d 0%, #ff8787 100%)',
                  borderRadius: 8,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(255, 169, 77, 0.4)'
                }}
              >
                <Text style={{ color: '#fff', fontWeight: 'bold' }}>🎂 蛋糕</Text>
              </motion.div>

              {/* 尺子 */}
              <motion.div
                drag="x"
                dragConstraints={rulerRef}
                dragMomentum={false}
                style={{
                  position: 'absolute',
                  top: 20,
                  left: rulerX,
                  width: 300,
                  height: 40,
                  background: 'linear-gradient(180deg, #ffe066 0%, #ffd43b 100%)',
                  borderRadius: 4,
                  cursor: 'grab',
                  touchAction: 'none',
                  userSelect: 'none'
                }}
                onDrag={(_, info) => {
                  const newValue = Math.max(0, Math.round((info.point.x - 50) / 15))
                  setMeasuredValue(newValue)
                }}
              >
                {/* 尺子刻度 */}
                {[...Array(21)].map((_, i) => (
                  <div key={i} style={{
                    position: 'absolute',
                    left: i * 15,
                    top: i % 5 === 0 ? 0 : 8,
                    width: 1,
                    height: i % 5 === 0 ? 20 : 12,
                    background: '#333'
                  }} />
                ))}
                <Text style={{
                  position: 'absolute',
                  top: -18,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  fontSize: 12,
                  fontWeight: 'bold',
                  color: '#333'
                }}>
                  拖动我！
                </Text>
              </motion.div>
            </div>

            <div style={{ textAlign: 'center', marginBottom: 16 }}>
              <Text strong style={{ fontSize: 24 }}>测量结果：{measuredValue} 厘米</Text>
            </div>

            <Space size="middle" style={{ display: 'flex', justifyContent: 'center' }}>
              <Button type="primary" onClick={resetMeasurement}>
                再测一次
              </Button>
              {measuredValue > 0 && (
                <Text type={Math.abs(measuredValue - targetLength) <= 2 ? 'success' : 'secondary'}>
                  {Math.abs(measuredValue - targetLength) <= 2 ? '✓ 接近了！' : `提示：正确答案在 ${targetLength} 附近`}
                </Text>
              )}
            </Space>
          </Card>
        </motion.div>
      )}

      {/* 单位选择 */}
      {activeTab === '选择' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <Card title="选择合适的单位">
            {quizQuestion < quizQuestions.length ? (
              <>
                <Paragraph style={{ fontSize: 18, textAlign: 'center', marginBottom: 24 }}>
                  这个物体应该用什么单位？
                </Paragraph>

                <motion.div
                  key={quizQuestion}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  style={{
                    textAlign: 'center',
                    padding: 32,
                    background: '#fafafa',
                    borderRadius: 12,
                    marginBottom: 24
                  }}
                >
                  <Text style={{ fontSize: 64 }}>❓</Text>
                  <Title level={2}>{quizQuestions[quizQuestion].object}</Title>
                  <Text type="secondary">大约 {quizQuestions[quizQuestion].length} ___</Text>
                </motion.div>

                <Space size="large" style={{ display: 'flex', justifyContent: 'center' }}>
                  {quizQuestions[quizQuestion].options.map((option) => (
                    <motion.div
                      key={option}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button
                        type={quizAnswer === option ? 'primary' : 'default'}
                        size="large"
                        style={{
                          width: 120,
                          height: 60,
                          fontSize: 18,
                          background: quizAnswer === option
                            ? (option === '厘米' ? '#1890ff' : '#52c41a')
                            : undefined
                        }}
                        onClick={() => setQuizAnswer(option)}
                      >
                        {option}
                      </Button>
                    </motion.div>
                  ))}
                </Space>

                <div style={{ textAlign: 'center', marginTop: 24 }}>
                  <Space size="middle">
                    <Button
                      type="primary"
                      size="large"
                      onClick={nextQuiz}
                      disabled={!quizAnswer}
                    >
                      确认
                    </Button>
                    <Text type="secondary">
                      第 {quizQuestion + 1} / {quizQuestions.length} 题
                    </Text>
                  </Space>
                </div>
              </>
            ) : (
              <Result
                status="success"
                title="🎉 挑战完成！"
                subTitle={`你答对了 ${score} / ${quizQuestions.length} 题`}
                extra={
                  <Button type="primary" onClick={resetQuiz}>
                    再来一次
                  </Button>
                }
              />
            )}
          </Card>
        </motion.div>
      )}
    </div>
  )
}

export default LengthUnitsTutorial
