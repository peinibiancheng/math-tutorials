import { useState } from 'react'
import { Typography, Slider, Space } from 'antd'
import { Stage, Layer, Rect, Text } from 'react-konva'

const { Title, Paragraph } = Typography

const MultiplicationTutorial = () => {
  const [rows, setRows] = useState(3)
  const [cols, setCols] = useState(4)
  const cellSize = 50
  const spacing = 10

  const total = rows * cols

  return (
    <div>
      <Title level={4}>乘法可视化</Title>
      <Paragraph>
        乘法可以理解为重复相加，或者是矩形的面积。让我们通过图形来理解乘法！
      </Paragraph>

      <Space direction="vertical" size="large" style={{ width: '100%', marginTop: 24 }}>
        <div>
          <Paragraph>行数: {rows}</Paragraph>
          <Slider
            min={1}
            max={8}
            value={rows}
            onChange={setRows}
          />
        </div>
        <div>
          <Paragraph>列数: {cols}</Paragraph>
          <Slider
            min={1}
            max={8}
            value={cols}
            onChange={setCols}
          />
        </div>
      </Space>

      <div style={{ marginTop: 24, textAlign: 'center' }}>
        <Title level={2}>
          {rows} × {cols} = {total}
        </Title>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 24 }}>
        <Stage
          width={cols * (cellSize + spacing) + spacing}
          height={rows * (cellSize + spacing) + spacing}
        >
          <Layer>
            {[...Array(rows)].map((_, rowIndex) =>
              [...Array(cols)].map((_, colIndex) => (
                <Rect
                  key={`${rowIndex}-${colIndex}`}
                  x={colIndex * (cellSize + spacing) + spacing}
                  y={rowIndex * (cellSize + spacing) + spacing}
                  width={cellSize}
                  height={cellSize}
                  fill={`hsl(${(rowIndex * cols + colIndex) * 30}, 70%, 60%)`}
                  stroke="#333"
                  strokeWidth={2}
                />
              ))
            )}
            {[...Array(cols)].map((_, colIndex) => (
              <Text
                key={`col-label-${colIndex}`}
                x={colIndex * (cellSize + spacing) + spacing + cellSize / 2 - 8}
                y={5}
                text={`${colIndex + 1}`}
                fontSize={16}
                fill="#333"
              />
            ))}
          </Layer>
        </Stage>
      </div>

      <Paragraph style={{ marginTop: 24, textAlign: 'center' }}>
        图中有 <strong>{rows}</strong> 行和 <strong>{cols}</strong> 列，
        总共 <strong>{total}</strong> 个格子
      </Paragraph>
    </div>
  )
}

export default MultiplicationTutorial
