import { useState } from 'react'
import { Button, Typography, Segmented, Card, Result, Tag, Space } from 'antd'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckOutlined, CloseOutlined, AimOutlined } from '@ant-design/icons'

const { Title, Paragraph, Text } = Typography

const CombinationTutorial = () => {
  const [activeTab, setActiveTab] = useState('衣服')
  const [selectedItems, setSelectedItems] = useState([])
  const [combinations, setCombinations] = useState([])
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)

  const clothes = [
    { id: 'top1', name: 'T恤', icon: '👕', category: 'top' },
    { id: 'top2', name: '衬衫', icon: '👔', category: 'top' },
    { id: 'top3', name: '毛衣', icon: '🧶', category: 'top' },
    { id: 'pants1', name: '牛仔裤', icon: '👖', category: 'pants' },
    { id: 'pants2', name: '裙子', icon: '👗', category: 'pants' },
    { id: 'pants3', name: '短裤', icon: '🩳', category: 'pants' },
    { id: 'shoes1', name: '运动鞋', icon: '👟', category: 'shoes' },
    { id: 'shoes2', name: '皮鞋', icon: '👞', category: 'shoes' },
    { id: 'shoes3', name: '凉鞋', icon: '🥿', category: 'shoes' },
  ]

  const food = [
    { id: 'main1', name: '米饭', icon: '🍚', category: 'main' },
    { id: 'main2', name: '面条', icon: '🍜', category: 'main' },
    { id: 'main3', name: '面包', icon: '🍞', category: 'main' },
    { id: 'dish1', name: '红烧肉', icon: '🍖', category: 'dish' },
    { id: 'dish2', name: '鱼', icon: '🐟', category: 'dish' },
    { id: 'dish3', name: '蔬菜', icon: '🥬', category: 'dish' },
    { id: 'soup1', name: '汤', icon: '🍲', category: 'soup' },
    { id: 'soup2', name: '粥', icon: '🥣', category: 'soup' },
  ]

  const toys = [
    { id: 'body1', name: '娃娃身体', icon: '👧', category: 'body' },
    { id: 'body2', name: '小熊身体', icon: '🧸', category: 'body' },
    { id: 'body3', name: '机器人身体', icon: '🤖', category: 'body' },
    { id: 'accessory1', name: '帽子', icon: '🎩', category: 'accessory' },
    { id: 'accessory2', name: '眼镜', icon: '🕶️', category: 'accessory' },
    { id: 'accessory3', name: '围巾', icon: '🧣', category: 'accessory' },
    { id: 'accessory4', name: '书包', icon: '🎒', category: 'accessory' },
  ]

  const currentItems = activeTab === '衣服' ? clothes : activeTab === '食物' ? food : toys

  const categories = activeTab === '衣服' 
    ? { top: '上衣', pants: '裤子', shoes: '鞋子' }
    : activeTab === '食物' 
      ? { main: '主食', dish: '菜肴', soup: '汤品' }
      : { body: '身体', accessory: '配饰' }

  const handleItemClick = (item) => {
    const hasItem = selectedItems.find(i => i.category === item.category)
    if (hasItem) {
      setSelectedItems(prev => prev.filter(i => i.category !== item.category))
    } else {
      setSelectedItems(prev => [...prev, item])
    }
  }

  const calculateCombinations = () => {
    const catItems = {}
    Object.keys(categories).forEach(cat => {
      catItems[cat] = currentItems.filter(i => i.category === cat)
    })

    const allCombinations = []
    const categoryKeys = Object.keys(catItems)
    
    const generate = (index, current) => {
      if (index === categoryKeys.length) {
        allCombinations.push([...current])
        return
      }
      const cat = categoryKeys[index]
      catItems[cat].forEach(item => {
        generate(index + 1, [...current, item])
      })
    }

    generate(0, [])
    setCombinations(allCombinations)
    setShowResult(true)
    setScore(allCombinations.length)
  }

  const reset = () => {
    setSelectedItems([])
    setCombinations([])
    setShowResult(false)
  }

  const tabs = [
    { label: '👕 衣服搭配', value: '衣服' },
    { label: '🍽️ 食物搭配', value: '食物' },
    { label: '🧸 玩具搭配', value: '玩具' },
  ]

  return (
    <div>
      <Title level={4}>搭配问题</Title>
      <Paragraph>
        搭配问题就是计算不同物品组合的可能性。比如选择上衣、裤子和鞋子各一件，可以有多少种搭配呢？
      </Paragraph>

      <Segmented
        options={tabs}
        value={activeTab}
        onChange={(value) => {
          setActiveTab(value)
          reset()
        }}
        style={{ marginBottom: 24 }}
        block
      />

      <Card title="选择物品来组合">
        <Paragraph>
          从下面选择不同类别的物品，看看能组成多少种搭配！
        </Paragraph>

        <div style={{ marginBottom: 24 }}>
          {Object.entries(categories).map(([key, label]) => (
            <div key={key} style={{ marginBottom: 16 }}>
              <Text strong style={{ fontSize: 16, marginBottom: 8, display: 'block' }}>
                {label}
                <Tag color={selectedItems.find(i => i.category === key) ? 'green' : 'default'}>
                  {selectedItems.find(i => i.category === key)?.name || '未选择'}
                </Tag>
              </Text>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                {currentItems.filter(i => i.category === key).map(item => (
                  <motion.button
                    key={item.id}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleItemClick(item)}
                    style={{
                      width: 80,
                      height: 80,
                      fontSize: 36,
                      borderRadius: 12,
                      border: selectedItems.find(i => i.id === item.id)
                        ? '3px solid #1890ff'
                        : '2px solid #d9d9d9',
                      background: selectedItems.find(i => i.id === item.id)
                        ? '#e6f7ff'
                        : '#fff',
                      cursor: 'pointer',
                      boxShadow: selectedItems.find(i => i.id === item.id)
                        ? '0 4px 12px rgba(24, 144, 255, 0.3)'
                        : '0 2px 8px rgba(0,0,0,0.1)'
                    }}
                  >
                    {item.icon}
                  </motion.button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* 已选组合预览 */}
        {selectedItems.length > 0 && (
          <div style={{ 
            marginBottom: 24, 
            padding: 16, 
            background: '#f6ffed', 
            borderRadius: 8,
            border: '2px dashed #b7eb8f'
          }}>
            <Text strong style={{ display: 'block', marginBottom: 8 }}>已选组合：</Text>
            <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
              {selectedItems.map(item => (
                <motion.div
                  key={item.id}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  style={{ textAlign: 'center' }}
                >
                  <div style={{ fontSize: 48 }}>{item.icon}</div>
                  <Text type="secondary" style={{ fontSize: 12 }}>{item.name}</Text>
                </motion.div>
              ))}
              {Object.keys(categories).length > selectedItems.length && (
                <div style={{ fontSize: 32, color: '#999' }}>...</div>
              )}
            </div>
          </div>
        )}

        <Space size="middle">
          <Button
            type="primary"
            size="large"
            onClick={calculateCombinations}
            icon={<AimOutlined />}
          >
            计算所有搭配
          </Button>
          <Button
            size="large"
            onClick={reset}
            icon={<CloseOutlined />}
          >
            重新选择
          </Button>
        </Space>
      </Card>

      {/* 组合结果 */}
      {showResult && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card title={
            <span>
              🎯 所有搭配组合
              <Tag color="gold">{combinations.length} 种</Tag>
            </span>
          }>
            <Result
              status="success"
              title={`一共有 ${combinations.length} 种搭配方式！`}
              subTitle={
                <>
                  <Paragraph>
                    {Object.values(categories).map((cat, i) => (
                      <span key={i}>
                        {cat}有 {currentItems.filter(item => item.category === Object.keys(categories)[i]).length} 种选择
                        {i < Object.values(categories).length - 1 && ' × '}
                      </span>
                    ))}
                    = {combinations.length} 种搭配
                  </Paragraph>
                </>
              }
              icon={<CheckOutlined style={{ color: '#52c41a' }} />}
            />

            <div style={{ marginTop: 24 }}>
              <Text strong>所有组合：</Text>
              <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 12 }}>
                {combinations.map((combo, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    style={{
                      padding: 12,
                      background: '#fff',
                      borderRadius: 8,
                      border: '1px solid #e8e8e8',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8
                    }}
                  >
                    {combo.map((item, i) => (
                      <span key={i} style={{ fontSize: 28 }}>{item.icon}</span>
                    ))}
                  </motion.div>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  )
}

export default CombinationTutorial
