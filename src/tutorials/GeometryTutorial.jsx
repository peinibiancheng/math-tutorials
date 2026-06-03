import { useState, useRef, useEffect } from 'react'
import { Typography, Radio } from 'antd'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

const { Title, Paragraph } = Typography

const GeometryTutorial = () => {
  const [shape, setShape] = useState('cube')
  const containerRef = useRef(null)
  const sceneRef = useRef(null)
  const cameraRef = useRef(null)
  const rendererRef = useRef(null)
  const meshRef = useRef(null)
  const controlsRef = useRef(null)

  useEffect(() => {
    if (!containerRef.current) return

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0xf0f0f0)
    sceneRef.current = scene

    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / 400,
      0.1,
      1000
    )
    camera.position.z = 5
    cameraRef.current = camera

    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(containerRef.current.clientWidth, 400)
    containerRef.current.appendChild(renderer.domElement)
    rendererRef.current = renderer

    const controls = new OrbitControls(camera, renderer.domElement)
    controlsRef.current = controls

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
    scene.add(ambientLight)

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
    directionalLight.position.set(5, 5, 5)
    scene.add(directionalLight)

    let geometry
    switch (shape) {
      case 'cube':
        geometry = new THREE.BoxGeometry(2, 2, 2)
        break
      case 'sphere':
        geometry = new THREE.SphereGeometry(1.5, 32, 32)
        break
      case 'cone':
        geometry = new THREE.ConeGeometry(1.2, 2, 32)
        break
      case 'torus':
        geometry = new THREE.TorusGeometry(1, 0.4, 16, 100)
        break
      default:
        geometry = new THREE.BoxGeometry(2, 2, 2)
    }

    const material = new THREE.MeshPhongMaterial({
      color: 0x1890ff,
      shininess: 100,
    })

    const mesh = new THREE.Mesh(geometry, material)
    scene.add(mesh)
    meshRef.current = mesh

    const animate = () => {
      requestAnimationFrame(animate)
      if (meshRef.current) {
        meshRef.current.rotation.x += 0.005
        meshRef.current.rotation.y += 0.01
      }
      controls.update()
      renderer.render(scene, camera)
    }

    animate()

    const handleResize = () => {
      if (!containerRef.current || !camera || !renderer) return
      const width = containerRef.current.clientWidth
      camera.aspect = width / 400
      camera.updateProjectionMatrix()
      renderer.setSize(width, 400)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      if (rendererRef.current) {
        rendererRef.current.dispose()
        if (containerRef.current && rendererRef.current.domElement) {
          containerRef.current.removeChild(rendererRef.current.domElement)
        }
      }
    }
  }, [])

  useEffect(() => {
    if (!sceneRef.current || !meshRef.current) return

    let newGeometry
    switch (shape) {
      case 'cube':
        newGeometry = new THREE.BoxGeometry(2, 2, 2)
        break
      case 'sphere':
        newGeometry = new THREE.SphereGeometry(1.5, 32, 32)
        break
      case 'cone':
        newGeometry = new THREE.ConeGeometry(1.2, 2, 32)
        break
      case 'torus':
        newGeometry = new THREE.TorusGeometry(1, 0.4, 16, 100)
        break
      default:
        newGeometry = new THREE.BoxGeometry(2, 2, 2)
    }

    meshRef.current.geometry.dispose()
    meshRef.current.geometry = newGeometry
  }, [shape])

  const getShapeName = () => {
    const names = {
      cube: '立方体',
      sphere: '球体',
      cone: '圆锥',
      torus: '圆环',
    }
    return names[shape]
  }

  return (
    <div>
      <Title level={4}>几何图形认识</Title>
      <Paragraph>
        让我们来认识一些常见的三维几何图形！你可以用鼠标拖动旋转查看。
      </Paragraph>

      <div style={{ marginTop: 24, marginBottom: 24 }}>
        <Radio.Group value={shape} onChange={(e) => setShape(e.target.value)}>
          <Radio.Button value="cube">立方体</Radio.Button>
          <Radio.Button value="sphere">球体</Radio.Button>
          <Radio.Button value="cone">圆锥</Radio.Button>
          <Radio.Button value="torus">圆环</Radio.Button>
        </Radio.Group>
      </div>

      <div ref={containerRef} style={{ width: '100%', height: 400 }} />

      <div style={{ marginTop: 24 }}>
        <Title level={5}>{getShapeName()}</Title>
        <Paragraph>
          {shape === 'cube' && '立方体是由6个正方形面组成的三维图形，有12条边和8个顶点。'}
          {shape === 'sphere' && '球体是一个完全对称的三维图形，所有点到中心的距离都相等。'}
          {shape === 'cone' && '圆锥是由一个圆形底面和一个顶点组成的三维图形。'}
          {shape === 'torus' && '圆环是一个轮胎形状的三维图形，可以看作是一个圆绕着圆外一条直线旋转而成。'}
        </Paragraph>
      </div>
    </div>
  )
}

export default GeometryTutorial
