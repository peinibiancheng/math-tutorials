import { Card, Tag, Typography } from 'antd'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

const { Title, Paragraph } = Typography
const { Meta } = Card

const TutorialCard = ({ tutorial }) => {
  const navigate = useNavigate()

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
    >
      <Card
        hoverable
        style={{ height: '100%' }}
        cover={
          <div
            style={{
              height: 160,
              background: tutorial.color || '#f0f0f0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 64,
            }}
          >
            {tutorial.icon}
          </div>
        }
        onClick={() => navigate(`/tutorial/${tutorial.id}`)}
      >
        <Meta
          title={<Title level={4} style={{ marginBottom: 8 }}>{tutorial.title}</Title>}
          description={
            <>
              <Paragraph ellipsis={{ rows: 2 }} style={{ marginBottom: 8 }}>
                {tutorial.description}
              </Paragraph>
              <div>
                {tutorial.tags?.map((tag, index) => (
                  <Tag key={index} color="blue" style={{ marginBottom: 4 }}>
                    {tag}
                  </Tag>
                ))}
              </div>
            </>
          }
        />
      </Card>
    </motion.div>
  )
}

export default TutorialCard
