import { useState } from 'react'
import { Button, InputNumber, Typography, Space, Result } from 'antd'
import { motion } from 'framer-motion'
import { CheckOutlined, CloseOutlined } from '@ant-design/icons'

const { Title, Paragraph, Text } = Typography

const AdditionTutorial = () => {
  const [num1, setNum1] = useState(3)
  const [num2, setNum2] = useState(4)
  const [userAnswer, setUserAnswer] = useState(null)
  const [feedback, setFeedback] = useState(null)

  const correctAnswer = num1 + num2

  const checkAnswer = () => {
    if (userAnswer === correctAnswer) {
      setFeedback('correct')
    } else {
      setFeedback('wrong')
    }
  }

  const reset = () => {
    setNum1(Math.floor(Math.random() * 10) + 1)
    setNum2(Math.floor(Math.random() * 10) + 1)
    setUserAnswer(null)
    setFeedback(null)
  }

  return (
    <div>
      <Title level={4}>加法运算练习</Title>
      <Paragraph>
        加法是将两个或多个数合并成一个数的运算。让我们来练习一下吧！
      </Paragraph>
      
      <div style={{ marginBottom: 24, padding: 24, background: '#f5f5f5', borderRadius: 8 }}>
        <Space size="large" align="center">
          <div style={{ textAlign: 'center' }}>
            <Text strong style={{ fontSize: 48 }}>{num1}</Text>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 4, marginTop: 8 }}>
              {[...Array(num1)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  style={{
                    width: 20,
                    height: 20,
                    background: '#1890ff',
                    borderRadius: '50%',
                  }}
                />
              ))}
            </div>
          </div>
          
          <Text strong style={{ fontSize: 48 }}>+</Text>
          
          <div style={{ textAlign: 'center' }}>
            <Text strong style={{ fontSize: 48 }}>{num2}</Text>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 4, marginTop: 8 }}>
              {[...Array(num2)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: (num1 + i) * 0.1 }}
                  style={{
                    width: 20,
                    height: 20,
                    background: '#52c41a',
                    borderRadius: '50%',
                  }}
                />
              ))}
            </div>
          </div>
          
          <Text strong style={{ fontSize: 48 }}>=</Text>
          
          <div>
            <InputNumber
              size="large"
              style={{ width: 100, fontSize: 32, height: 60 }}
              value={userAnswer}
              onChange={setUserAnswer}
              placeholder="?"
            />
          </div>
        </Space>
      </div>
      
      <Space size="middle">
        <Button type="primary" size="large" onClick={checkAnswer} disabled={userAnswer === null}>
          检查答案
        </Button>
        <Button size="large" onClick={reset}>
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
              subTitle={`${num1} + ${num2} = ${correctAnswer}`}
              icon={<CheckOutlined style={{ color: '#52c41a' }} />}
            />
          ) : (
            <Result
              status="error"
              title="再试一次"
              subTitle={`正确答案是 ${correctAnswer}`}
              icon={<CloseOutlined style={{ color: '#ff4d4f' }} />}
            />
          )}
        </motion.div>
      )}
    </div>
  )
}

export default AdditionTutorial
