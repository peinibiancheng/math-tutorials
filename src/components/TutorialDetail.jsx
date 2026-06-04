import { useParams, useNavigate } from 'react-router-dom'
import { Button, Card, Typography } from 'antd'
import { ArrowLeftOutlined } from '@ant-design/icons'
import { motion } from 'framer-motion'
import { tutorials } from '../data/tutorials'
import AdditionTutorial from '../tutorials/AdditionTutorial'
import MultiplicationTutorial from '../tutorials/MultiplicationTutorial'
import GeometryTutorial from '../tutorials/GeometryTutorial'
import FractionsTutorial from '../tutorials/FractionsTutorial'
import LengthUnitsTutorial from '../tutorials/LengthUnitsTutorial'
import DivisionTutorial from '../tutorials/DivisionTutorial'
import CombinationTutorial from '../tutorials/CombinationTutorial'
import ObservationTutorial from '../tutorials/ObservationTutorial'
import MagicNecklaceTutorial from '../tutorials/MagicNecklaceTutorial'

const { Title } = Typography

const TutorialDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const tutorial = tutorials.find(t => t.id === id)

  const renderTutorial = () => {
    switch (tutorial?.component) {
      case 'AdditionTutorial':
        return <AdditionTutorial />
      case 'MultiplicationTutorial':
        return <MultiplicationTutorial />
      case 'GeometryTutorial':
        return <GeometryTutorial />
      case 'FractionsTutorial':
        return <FractionsTutorial />
      case 'LengthUnitsTutorial':
        return <LengthUnitsTutorial />
      case 'DivisionTutorial':
        return <DivisionTutorial />
      case 'CombinationTutorial':
        return <CombinationTutorial />
      case 'ObservationTutorial':
        return <ObservationTutorial />
      case 'MagicNecklaceTutorial':
        return <MagicNecklaceTutorial />
      default:
        return <div>教程未找到</div>
    }
  }

  if (!tutorial) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <Title level={3}>教程未找到</Title>
        <Button onClick={() => navigate('/')} type="primary">
          返回首页
        </Button>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <Button
        icon={<ArrowLeftOutlined />}
        onClick={() => navigate('/')}
        style={{ marginBottom: 16 }}
      >
        返回课程列表
      </Button>
      <Card>
        <Title level={2} style={{ marginBottom: 24 }}>{tutorial.title}</Title>
        {renderTutorial()}
      </Card>
    </motion.div>
  )
}

export default TutorialDetail
