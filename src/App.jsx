import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom'
import { Layout, Typography, Button } from 'antd'
import { ArrowLeftOutlined } from '@ant-design/icons'
import { motion } from 'framer-motion'
import TutorialGallery from './components/TutorialGallery'
import TutorialDetail from './components/TutorialDetail'
import './App.css'

const { Header, Content } = Layout
const { Title } = Typography

function AppHeader() {
  const navigate = useNavigate()
  return (
    <Header className="app-header">
      <Title 
        level={2} 
        style={{ 
          color: 'white', 
          margin: 0, 
          textAlign: 'center',
          cursor: 'pointer'
        }}
        onClick={() => navigate('/')}
      >
        📐 数学互动教程
      </Title>
    </Header>
  )
}

function App() {
  return (
    <Router>
      <Layout className="app-layout">
        <AppHeader />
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
