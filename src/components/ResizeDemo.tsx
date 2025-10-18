import React, { useState } from 'react';
import { Resizable } from 're-resizable';

const ResizeDemo: React.FC = () => {
  const [dimensions, setDimensions] = useState({ width: 200, height: 100 });
  const [isResizing, setIsResizing] = useState(false);

  return (
    <div style={{ 
      padding: '40px', 
      backgroundColor: '#f0f0f0', 
      minHeight: '400px',
      fontFamily: 'Inter, sans-serif'
    }}>
      <h2 style={{ marginBottom: '20px', color: '#333' }}>
        🔧 React Resize Library Demo
      </h2>
      
      <div style={{ marginBottom: '20px', fontSize: '14px', color: '#666' }}>
        <strong>Instructions:</strong> Drag từ các góc hoặc cạnh để resize box dưới đây
      </div>

      <div style={{
        border: '2px dashed #ccc',
        borderRadius: '8px',
        padding: '20px',
        backgroundColor: 'white',
        position: 'relative',
        minHeight: '300px'
      }}>
        <Resizable
          size={dimensions}
          onResizeStart={() => {
            setIsResizing(true);
            console.log('🔄 Resize started');
          }}
          onResize={(e: MouseEvent | TouchEvent, direction: any, ref: HTMLElement) => {
            setDimensions({
              width: ref.offsetWidth,
              height: ref.offsetHeight
            });
            console.log('📏 Resizing:', { 
              width: ref.offsetWidth, 
              height: ref.offsetHeight,
              direction 
            });
          }}
          onResizeStop={() => {
            setIsResizing(false);
            console.log('✅ Resize finished');
          }}
          minWidth={100}
          minHeight={60}
          maxWidth={500}
          maxHeight={300}
          handleStyles={{
            topRight: {
              background: '#3b82f6',
              border: '2px solid #ffffff',
              borderRadius: '4px',
              width: '12px',
              height: '12px',
              zIndex: 999
            },
            topLeft: {
              background: '#3b82f6',
              border: '2px solid #ffffff',
              borderRadius: '4px',
              width: '12px',
              height: '12px',
              zIndex: 999
            },
            bottomRight: {
              background: '#3b82f6',
              border: '2px solid #ffffff',
              borderRadius: '4px',
              width: '12px',
              height: '12px',
              zIndex: 999
            },
            bottomLeft: {
              background: '#3b82f6',
              border: '2px solid #ffffff',
              borderRadius: '4px',
              width: '12px',
              height: '12px',
              zIndex: 999
            },
            top: {
              background: '#3b82f6',
              border: '1px solid #ffffff',
              borderRadius: '2px',
              height: '4px',
              zIndex: 999
            },
            bottom: {
              background: '#3b82f6',
              border: '1px solid #ffffff',
              borderRadius: '2px',
              height: '4px',
              zIndex: 999
            },
            left: {
              background: '#3b82f6',
              border: '1px solid #ffffff',
              borderRadius: '2px',
              width: '4px',
              zIndex: 999
            },
            right: {
              background: '#3b82f6',
              border: '1px solid #ffffff',
              borderRadius: '2px',
              width: '4px',
              zIndex: 999
            }
          }}
          style={{
            background: isResizing ? '#e3f2fd' : '#f8f9fa',
            border: isResizing ? '2px solid #3b82f6' : '1px solid #dee2e6',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            gap: '10px',
            transition: isResizing ? 'none' : 'all 0.2s ease',
            boxShadow: isResizing ? '0 8px 25px rgba(59, 130, 246, 0.2)' : '0 2px 4px rgba(0,0,0,0.1)'
          }}
        >
          <div style={{
            fontSize: '18px',
            fontWeight: 'bold',
            color: isResizing ? '#3b82f6' : '#333'
          }}>
            📦 Resizable Box
          </div>
          
          <div style={{
            fontSize: '14px',
            color: '#666',
            textAlign: 'center'
          }}>
            <div>Width: {dimensions.width}px</div>
            <div>Height: {dimensions.height}px</div>
            <div style={{ marginTop: '5px', fontWeight: 'bold' }}>
              {isResizing ? '🔄 Resizing...' : '✋ Ready'}
            </div>
          </div>

          <div style={{
            position: 'absolute',
            bottom: '8px',
            right: '8px',
            fontSize: '12px',
            color: '#999',
            background: 'rgba(255,255,255,0.8)',
            padding: '2px 6px',
            borderRadius: '4px'
          }}>
            re-resizable
          </div>
        </Resizable>
      </div>

      <div style={{ 
        marginTop: '20px', 
        padding: '15px',
        backgroundColor: '#ffffff',
        borderRadius: '8px',
        border: '1px solid #e0e0e0'
      }}>
        <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>🎯 Features:</h3>
        <ul style={{ margin: 0, paddingLeft: '20px', color: '#666' }}>
          <li>✅ Resize từ 8 directions (4 corners + 4 edges)</li>
          <li>✅ Min/Max constraints (100x60 → 500x300)</li>
          <li>✅ Visual feedback khi resize</li>
          <li>✅ Smooth transitions</li>
          <li>✅ Console logging cho debugging</li>
          <li>✅ Custom handle styling</li>
        </ul>
      </div>
    </div>
  );
};

export default ResizeDemo;