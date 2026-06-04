import { useState, useEffect } from 'react'
import { Button, Typography, Segmented, Space, Card, Progress, Result, Tag, Badge } from 'antd'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckOutlined, CloseOutlined, TrophyOutlined } from '@ant-design/icons'

const { Title, Paragraph, Text } = Typography

const DivisionTutorial = () => {
  const [activeTab, setActiveTab] = useState('平均分')
  const [score, setScore] = useState(0)
  const [totalAttempts, setTotalAttempts] = useState(0)

  // 平均分游戏状态
  const [fruits, setFruits] = useState([])
  const [plates, setPlates] = useState([])
  const [dragFruit, setDragFruit] = useState(null)
  const [dragIndex, setDragIndex] = useState(null)

  // 口诀求商状态
  const [quotientProblem, setQuotientProblem] = useState({ num1: 8, num2: 2, answer: 4 })
  const [quotientOptions, setQuotientOptions] = useState([])
  const [userQuotient, setUserQuotient] = useState(null)
  const [quotientFeedback, setQuotientFeedback] = useState(null)

  // 互逆填空状态
  const [inverseProblem, setInverseProblem] = useState({ num1: 3, num2: 4, num3: 12, type: 'div' })
  const [inverseAnswer, setInverseAnswer] = useState(null)
  const [inverseFeedback, setInverseFeedback] = useState(null)

  // 挑战关卡状态
  const [challengeLevel, setChallengeLevel] = useState(1)
  const [challengeProblem, setChallengeProblem] = useState({ num1: 12, num2: 4, answer: 3 })
  const [challengeAnswer, setChallengeAnswer] = useState(null)
  const [challengeFeedback, setChallengeFeedback] = useState(null)

  // 水果图标
  const fruitIcons = ['🍊', '🍎', '🍋', '🍇', '🍓', '🍌', '🥝', '🍉']

  useEffect(() => {
    initDividingGame()
    generateQuotientProblem()
    generateInverseProblem()
    generateChallengeProblem()
  }, [])

  const initDividingGame = () => {
    const numPlates = Math.min(4, Math.floor(Math.random() * 3) + 2)
    const fruitsPerPlate = Math.floor(Math.random() * 3) + 2
    const numFruits = numPlates * fruitsPerPlate

    const newFruits = Array.from({ length: numFruits }, (_, i) => ({
      id: i,
      icon: fruitIcons[Math.floor(Math.random() * fruitIcons.length)],
      placed: false
    }))

    const newPlates = Array.from({ length: numPlates }, (_, i) => ({
      id: i,
      fruits: []
    }))

    setFruits(newFruits)
    setPlates(newPlates)
  }

  const handleFruitDrag = (index) => {
    setDragFruit(fruits[index])
    setDragIndex(index)
  }

  const handlePlateDrop = (plateId) => {
    if (dragFruit === null || dragIndex === null) return

    setPlates(prev => prev.map(p => {
      if (p.id === plateId) {
        return { ...p, fruits: [...p.fruits, { ...dragFruit }] }
      }
      return p
    }))

    setFruits(prev => prev.map((f, i) => {
      if (i === dragIndex) {
        return { ...f, placed: true }
      }
      return f
    }))

    setDragFruit(null)
    setDragIndex(null)
  }

  const generateQuotientProblem = () => {
    const num2 = Math.floor(Math.random() * 8) + 2
    const answer = Math.floor(Math.random() * 8) + 2
    const num1 = num2 * answer

    setQuotientProblem({ num1, num2, answer })
    setUserQuotient(null)
    setQuotientFeedback(null)

    const options = [answer]
    while (options.length < 4) {
      const opt = Math.floor(Math.random() * 9) + 1
      if (!options.includes(opt)) {
        options.push(opt)
      }
    }
    setQuotientOptions(options.sort(() => Math.random() - 0.5))
  }

  const checkQuotient = (opt) => {
    setTotalAttempts(prev => prev + 1)
    setUserQuotient(opt)
    if (opt === quotientProblem.answer) {
      setQuotientFeedback('correct')
      setScore(prev => prev + 1)
    } else {
      setQuotientFeedback('wrong')
    }
  }

  const generateInverseProblem = () => {
    const num1 = Math.floor(Math.random() * 8) + 2
    const num2 = Math.floor(Math.random() * 8) + 2
    const num3 = num1 * num2

    const type = Math.random() > 0.5 ? 'div' : 'mul'

    setInverseProblem({ num1, num2, num3, type })
    setInverseAnswer(null)
    setInverseFeedback(null)
  }

  const checkInverse = () => {
    setTotalAttempts(prev => prev + 1)
    let isCorrect = false

    if (inverseProblem.type === 'div') {
      isCorrect = inverseAnswer === inverseProblem.num3
    } else {
      isCorrect = inverseAnswer === inverseProblem.num2
    }

    setInverseFeedback(isCorrect ? 'correct' : 'wrong')
    if (isCorrect) {
      setScore(prev => prev + 1)
    }
  }

  const generateChallengeProblem = () => {
    const num2 = Math.floor(Math.random() * (challengeLevel + 2)) + 2
    const answer = Math.floor(Math.random() * (challengeLevel + 2)) + 2
    const num1 = num2 * answer

    setChallengeProblem({ num1, num2, answer })
    setChallengeAnswer(null)
    setChallengeFeedback(null)
  }

  const checkChallenge = () => {
    setTotalAttempts(prev => prev + 1)
    if (challengeAnswer === challengeProblem.answer) {
      setChallengeFeedback('correct')
      setScore(prev => prev + 1)
      setTimeout(() => {
        setChallengeLevel(prev => prev + 1)
        generateChallengeProblem()
      }, 1500)
    } else {
      setChallengeFeedback('wrong')
    }
  }

  const tabs = [
    { label: '🍊 平均分', value: '平均分' },
    { label: '🔢 口诀求商', value: '口诀' },
    { label: '⚖️ 互逆填空', value: '互逆' },
    { label: '🎯 挑战关卡', value: '挑战' },
  ]

  return (
    <div>
      <Title level={4}>表内除法</Title>
      <Paragraph>
        除法是平均分的学问，一起来用有趣的方式学习除法吧！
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
          percent={Math.min(100, Math.round((score / Math.max(totalAttempts, 1)) * 100))}
          size="small"
          style={{ width: 200 }}
          status={score >= totalAttempts && totalAttempts > 0 ? 'success' : 'active'}
        />
        <Text type="secondary">得分 {score}</Text>
      </div>

      {/* 平均分游戏 */}
      {activeTab === '平均分' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Card
            title="🍊 把水果平均分到盘子里"
            extra={
              <Button onClick={initDividingGame} size="small">
                重新开始
              </Button>
            }
          >
            <Paragraph>
              这里有 {fruits.length} 个水果，放到 {plates.length} 个盘子里。
              <Text strong>
                每个盘子应该放 {Math.floor(fruits.length / plates.length)} 个
              </Text>
            </Paragraph>

            {/* 水果区 */}
            <div style={{
              display: 'flex',
              gap: 12,
              flexWrap: 'wrap',
              marginBottom: 24,
              minHeight: 80,
              padding: 16,
              background: '#fff7e6',
              borderRadius: 8,
              border: '2px dashed #ffd591'
            }}>
              {fruits.filter(f => !f.placed).map((fruit, index) => (
                <motion.div
                  key={fruit.id}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleFruitDrag(fruits.indexOf(fruit))}
                  style={{
                    fontSize: 48,
                    cursor: 'grab',
                    userSelect: 'none',
                    background: '#fff',
                    borderRadius: '50%',
                    padding: 8,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                  }}
                >
                  {fruit.icon}
                </motion.div>
              ))}
              {dragFruit && (
                <Text type="secondary" style={{ width: '100%', textAlign: 'center' }}>
                  点击上面的水果选中，再点击下方盘子放置
                </Text>
              )}
            </div>

            {/* 盘子区 */}
            <div style={{
              display: 'flex',
              gap: 20,
              justifyContent: 'center',
              flexWrap: 'wrap'
            }}>
              {plates.map(plate => (
                <motion.div
                  key={plate.id}
                  whileHover={{ scale: 1.03 }}
                  onClick={() => handlePlateDrop(plate.id)}
                  style={{
                    width: 120,
                    minHeight: 100,
                    background: 'radial-gradient(circle, #f0f0f0 0%, #ddd 100%)',
                    borderRadius: '50%',
                    border: '4px solid #ccc',
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    alignItems: 'center',
                    padding: 16,
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                  }}
                >
                  {plate.fruits.map((f, i) => (
                    <motion.div
                      key={f.id}
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      style={{ fontSize: 32 }}
                    >
                      {f.icon}
                    </motion.div>
                  ))}
                  <Tag color="blue" style={{ position: 'absolute', bottom: -30 }}>
                    {plate.fruits.length} 个
                  </Tag>
                </motion.div>
              ))}
            </div>

            {fruits.every(f => f.placed) && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ marginTop: 40, textAlign: 'center' }}
              >
                <div style={{ fontSize: 24, marginBottom: 16 }}>
                  {fruits.length} ÷ {plates.length} = {Math.floor(fruits.length / plates.length)}
                </div>
                <Text type="success" strong style={{ fontSize: 18 }}>
                  ✓ 完成！每个盘子都平均分好了！
                </Text>
              </motion.div>
            )}
          </Card>
        </motion.div>
      )}

      {/* 口诀求商 */}
      {activeTab === '口诀' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Card title="🔢 用乘法口诀求商">
            <div style={{ textAlign: 'center', marginBottom: 24, padding: 24 }}>
              <Text style={{ fontSize: 48, fontWeight: 'bold' }}>
                {quotientProblem.num1} ÷ {quotientProblem.num2} = ?
              </Text>
              <Paragraph style={{ marginTop: 16 }}>
                想：<Text strong>几</Text> × {quotientProblem.num2} = {quotientProblem.num1}
              </Paragraph>
              <Paragraph>
                {quotientProblem.num2} 乘 <Text strong>（）</Text> 等于 {quotientProblem.num1}
              </Paragraph>
            </div>

            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 24 }}>
              {quotientOptions.map(opt => (
                <motion.button
                  key={opt}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => checkQuotient(opt)}
                  disabled={quotientFeedback !== null}
                  style={{
                    width: 80,
                    height: 80,
                    fontSize: 32,
                    borderRadius: 12,
                    border: userQuotient === opt
                      ? '3px solid #1890ff'
                      : '2px solid #d9d9d9',
                    background: quotientFeedback === 'correct' && userQuotient === opt
                      ? '#f6ffed'
                      : quotientFeedback === 'wrong' && userQuotient === opt
                      ? '#fff2f0'
                      : '#fff',
                    cursor: quotientFeedback ? 'default' : 'pointer',
                    fontWeight: 'bold'
                  }}
                >
                  {opt}
                </motion.button>
              ))}
            </div>

            {quotientFeedback && (
              <AnimatePresence>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {quotientFeedback === 'correct' ? (
                    <Result
                      status="success"
                      title="太棒了！"
                      subTitle={`${quotientProblem.num1} ÷ ${quotientProblem.num2} = ${quotientProblem.answer}`}
                      icon={<CheckOutlined style={{ color: '#52c41a' }} />}
                      extra={
                        <Button type="primary" onClick={generateQuotientProblem}>
                          下一题
                        </Button>
                      }
                    />
                  ) : (
                    <Result
                      status="error"
                      title="再试一次"
                      subTitle={`正确答案是 ${quotientProblem.answer}，因为 ${quotientProblem.answer} × ${quotientProblem.num2} = ${quotientProblem.num1}`}
                      icon={<CloseOutlined style={{ color: '#ff4d4f' }} />}
                      extra={
                        <Button type="primary" onClick={generateQuotientProblem}>
                          下一题
                        </Button>
                      }
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            )}
          </Card>
        </motion.div>
      )}

      {/* 互逆填空 */}
      {activeTab === '互逆' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Card title="⚖️ 乘除法互逆填空">
            <div style={{ textAlign: 'center', marginBottom: 24, padding: 24 }}>
              <div style={{ fontSize: 40, fontWeight: 'bold', marginBottom: 16 }}>
                {inverseProblem.type === 'div' ? (
                  <>
                    {inverseProblem.num1} × {inverseProblem.num2} =
                    <input
                      type="number"
                      value={inverseAnswer ?? ''}
                      onChange={(e) => setInverseAnswer(e.target.value === '' ? null : parseInt(e.target.value))}
                      placeholder="?"
                      style={{
                        width: 80,
                        height: 60,
                        fontSize: 40,
                        textAlign: 'center',
                        border: '2px solid #1890ff',
                        borderRadius: 8,
                        margin: '0 8px'
                      }}
                    />
                  </>
                ) : (
                  <>
                    {inverseProblem.num3} ÷ {inverseProblem.num1} =
                    <input
                      type="number"
                      value={inverseAnswer ?? ''}
                      onChange={(e) => setInverseAnswer(e.target.value === '' ? null : parseInt(e.target.value))}
                      placeholder="?"
                      style={{
                        width: 80,
                        height: 60,
                        fontSize: 40,
                        textAlign: 'center',
                        border: '2px solid #1890ff',
                        borderRadius: 8,
                        margin: '0 8px'
                      }}
                    />
                  </>
                )}
              </div>
            </div>

            <div style={{ textAlign: 'center' }}>
              <Space size="middle">
                <Button
                  type="primary"
                  size="large"
                  onClick={checkInverse}
                  disabled={inverseAnswer === null || inverseFeedback !== null}
                >
                  确认
                </Button>
                <Button size="large" onClick={generateInverseProblem}>
                  换一题
                </Button>
              </Space>
            </div>

            {inverseFeedback && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ marginTop: 24 }}
              >
                {inverseFeedback === 'correct' ? (
                  <Result
                    status="success"
                    title="完美！"
                    subTitle={
                      inverseProblem.type === 'div'
                        ? `${inverseProblem.num1} × ${inverseProblem.num2} = ${inverseProblem.num3}`
                        : `${inverseProblem.num3} ÷ ${inverseProblem.num1} = ${inverseProblem.num2}`
                    }
                    extra={
                      <Button type="primary" onClick={generateInverseProblem}>
                        继续练习
                      </Button>
                    }
                  />
                ) : (
                  <Result
                    status="error"
                    title="再想想看"
                    subTitle={
                      inverseProblem.type === 'div'
                        ? `正确答案是 ${inverseProblem.num3}`
                        : `正确答案是 ${inverseProblem.num2}`
                    }
                    extra={
                      <Button type="primary" onClick={generateInverseProblem}>
                        下一题
                      </Button>
                    }
                  />
                )}
              </motion.div>
            )}
          </Card>
        </motion.div>
      )}

      {/* 挑战关卡 */}
      {activeTab === '挑战' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Card
            title={
              <span>
                🎯 挑战关卡
                <Badge count={`第 ${challengeLevel} 关`} style={{ marginLeft: 12 }} color="#52c41a" />
              </span>
            }
            style={{ borderColor: '#faad14', borderWidth: 2 }}
          >
            <div style={{ textAlign: 'center', padding: 32, background: '#fffbe6', borderRadius: 12 }}>
              <Title level={1} style={{ marginBottom: 32, fontSize: 56 }}>
                {challengeProblem.num1} ÷ {challengeProblem.num2} = ?
              </Title>

              <input
                type="number"
                value={challengeAnswer ?? ''}
                onChange={(e) => setChallengeAnswer(e.target.value === '' ? null : parseInt(e.target.value))}
                placeholder="输入答案"
                style={{
                  width: 150,
                  height: 80,
                  fontSize: 48,
                  textAlign: 'center',
                  border: '3px solid #faad14',
                  borderRadius: 12,
                  marginBottom: 24
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && challengeAnswer !== null && challengeFeedback === null) {
                    checkChallenge()
                  }
                }}
              />

              <div style={{ marginBottom: 24 }}>
                <Space size="middle">
                  <Button
                    type="primary"
                    size="large"
                    onClick={checkChallenge}
                    disabled={challengeAnswer === null || challengeFeedback !== null}
                    style={{ background: '#faad14', borderColor: '#faad14', height: 50, width: 150, fontSize: 18 }}
                  >
                    提交答案
                  </Button>
                </Space>
              </div>
            </div>

            {challengeFeedback && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {challengeFeedback === 'correct' ? (
                  <Result
                    status="success"
                    title={
                      <span>
                        <TrophyOutlined style={{ color: '#faad14', marginRight: 8 }} />
                        恭喜！进入第 {challengeLevel} 关！
                      </span>
                    }
                    subTitle="回答正确，继续加油！"
                  />
                ) : (
                  <Result
                    status="error"
                    title="哎呀，答错了"
                    subTitle={`正确答案是 ${challengeProblem.answer}，再试一次吧！`}
                    extra={
                      <Button
                        type="primary"
                        onClick={() => {
                          setChallengeFeedback(null)
                          setChallengeAnswer(null)
                        }}
                      >
                        重新挑战
                      </Button>
                    }
                  />
                )}
              </motion.div>
            )}

            <div style={{ marginTop: 24 }}>
              <Progress
                percent={Math.min(100, challengeLevel * 10)}
                status="active"
                strokeColor="#faad14"
              />
              <Text type="secondary" style={{ display: 'block', textAlign: 'center', marginTop: 8 }}>
                继续挑战更多关卡！
              </Text>
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  )
}

export default DivisionTutorial
