import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Layout, Typography, Button } from 'antd'
import { ArrowLeftOutlined } from '@ant-design/icons'
import { motion } from 'framer-motion'
import TutorialGallery from './components/TutorialGallery'
import TutorialDetail from './components/TutorialDetail'
import './App.css'

const { Header, Content } = Layout
const { Title } = Typography

function App() {
  return (
    <Router>
      <Layout className="app-layout">
        <Header className="app-header">
          <Title level={2} style={{ color: 'white', margin: 0, textAlign: 'center' }}>
            📐 数学互动教程
          </Title>
        </Header>
        <Content className="app-content">
          <Routes>
            <Route path="/" element={<TutorialGallery />} />
            <Route path="/tutorial/:id" element={<TutorialDetail />} />
          </Routes>
        </Content>
      </Layout>
    </Router>
  )
}

export default App
