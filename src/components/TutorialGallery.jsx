import { Row, Col } from 'antd'
import { motion } from 'framer-motion'
import TutorialCard from './TutorialCard'
import { tutorials } from '../data/tutorials'

const TutorialGallery = () => {
  return (
    <Row gutter={[24, 24]}>
      {tutorials.map((tutorial, index) => (
        <Col xs={24} sm={12} md={8} lg={6} key={tutorial.id}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <TutorialCard tutorial={tutorial} />
          </motion.div>
        </Col>
      ))}
    </Row>
  )
}

export default TutorialGallery
