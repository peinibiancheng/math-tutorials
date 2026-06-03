import { useState } from 'react'
import { Typography, Slider, Space, Row, Col } from 'antd'
import { motion } from 'framer-motion'

const { Title, Paragraph } = Typography

const FractionsTutorial = () => {
  const [numerator, setNumerator] = useState(1)
  const [denominator, setDenominator] = useState(4)

  const fraction = numerator / denominator

  const percentage = Math.round(fraction * 100)

  const renderPieChart = () => {
    const segments = []
    const radius = 80
    const centerX = 100
    const centerY = 100

    for (let i = 0; i < denominator; i++) {
      const startAngle = (i / denominator) * Math.PI * 2 - Math.PI / 2
      const endAngle = ((i + 1) / denominator) * Math.PI * 2 - Math.PI / 2

      const x1 = centerX + radius * Math.cos(startAngle)
      const y1 = centerY + radius * Math.sin(startAngle)
      const x2 = centerX + radius * Math.cos(endAngle)
      const y2 = centerY + radius * Math.sin(endAngle)

      const largeArcFlag = 1 / denominator > 0.5 ? 1 : 0
      const pathData = [
        `M ${centerX} ${centerY}`,
        `L ${x1} ${y1}`,
        `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
        'Z',
      ].join(' ')

      segments.push(
        <motion.path
          key={i}
          d={pathData}
          fill={i < numerator ? '#1890ff' : '#f0f0f0'}
          stroke="#fff"
          strokeWidth={2}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: i * 0.1 }}
        />
      )
    }

    return segments
  }

  return (
    <div>
      <Title level={4}>分数学习</Title>
      <Paragraph>
        分数表示一个整体被分成若干等份后的一部分。让我们通过图形来理解分数！
      </Paragraph>

      <Row gutter={[24, 24]} style={{ marginTop: 24 }}>
        <Col xs={24} md={12}>
          <Space direction="vertical" size="large" style={{ width: '100%' }}>
            <div>
              <Paragraph>分子 (取了几份): {numerator}</Paragraph>
              <Slider
                min={1}
                max={denominator}
                value={numerator}
                onChange={setNumerator}
              />
            </div>
            <div>
              <Paragraph>分母 (分成几份): {denominator}</Paragraph>
              <Slider
                min={2}
                max={12}
                value={denominator}
                onChange={(value) => {
                  setDenominator(value)
                  if (numerator > value) setNumerator(value)
                }}
              />
            </div>
          </Space>
        </Col>
        <Col xs={24} md={12} style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>
            <div>{numerator}</div>
            <div style={{ borderBottom: '4px solid #333', display: 'inline-block', padding: '0 20px' }}></div>
            <div>{denominator}</div>
          </div>
          <div style={{ fontSize: 24, marginBottom: 24 }}>
            = {percentage}%
          </div>
          <svg width="200" height="200">
            {renderPieChart()}
          </svg>
        </Col>
      </Row>

      <Paragraph style={{ marginTop: 24 }}>
        <strong>说明：</strong>这个饼图被分成了 <strong>{denominator}</strong> 等份，
        其中 <strong>{numerator}</strong> 份被填充了颜色，
        所以分数是 <strong>{numerator}/{denominator}</strong>，
        也就是 <strong>{percentage}%</strong>。
      </Paragraph>
    </div>
  )
}

export default FractionsTutorial
