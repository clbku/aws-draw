import React, { useState, useCallback } from 'react';

const PointerEventDemo: React.FC = () => {
  const [dimensions, setDimensions] = useState({ width: 200, height: 120 });
  const [isResizing, setIsResizing] = useState(false);
  const [resizeDirection, setResizeDirection] = useState('');
  const [eventLog, setEventLog] = useState<string[]>([]);

  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setEventLog(prev => [`[${timestamp}] ${message}`, ...prev.slice(0, 9)]);
  };

  const handleResizeStart = useCallback((e: React.PointerEvent, direction: string) => {
    e.preventDefault();
    e.stopPropagation();
    
    setIsResizing(true);
    setResizeDirection(direction);
    addLog(`🎯 Resize started: ${direction}`);
    
    const startX = e.clientX;
    const startY = e.clientY;
    const startWidth = dimensions.width;
    const startHeight = dimensions.height;

    const handlePointerMove = (e: PointerEvent) => {
      const deltaX = e.clientX - startX;
      const deltaY = e.clientY - startY;
      
      let newWidth = startWidth;
      let newHeight = startHeight;

      switch (direction) {
        case 'se':
          newWidth = Math.max(100, startWidth + deltaX);
          newHeight = Math.max(60, startHeight + deltaY);
          break;
        case 'sw':
          newWidth = Math.max(100, startWidth - deltaX);
          newHeight = Math.max(60, startHeight + deltaY);
          break;
        case 'ne':
          newWidth = Math.max(100, startWidth + deltaX);
          newHeight = Math.max(60, startHeight - deltaY);
          break;
        case 'nw':
          newWidth = Math.max(100, startWidth - deltaX);
          newHeight = Math.max(60, startHeight - deltaY);
          break;
        case 'e':
          newWidth = Math.max(100, startWidth + deltaX);
          break;
        case 'w':
          newWidth = Math.max(100, startWidth - deltaX);
          break;
        case 'n':
          newHeight = Math.max(60, startHeight - deltaY);
          break;
        case 's':
          newHeight = Math.max(60, startHeight + deltaY);
          break;
      }

      newWidth = Math.min(500, newWidth);
      newHeight = Math.min(300, newHeight);

      setDimensions({ width: newWidth, height: newHeight });
    };

    const handlePointerUp = (e: PointerEvent) => {
      setIsResizing(false);
      setResizeDirection('');
      addLog(`✅ Resize finished: ${direction}`);
      
      // Release pointer capture
      const target = e.target as Element;
      if (target?.releasePointerCapture) {
        target.releasePointerCapture(e.pointerId);
      }
      
      document.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerup', handlePointerUp);
    };

    // Capture pointer
    const target = e.target as Element;
    if (target.setPointerCapture) {
      target.setPointerCapture(e.pointerId);
    }
    
    document.addEventListener('pointermove', handlePointerMove);
    document.addEventListener('pointerup', handlePointerUp);
  }, [dimensions]);

  return (
    <div style={{ 
      padding: '40px', 
      backgroundColor: '#f8fafc', 
      minHeight: '500px',
      fontFamily: 'Inter, sans-serif'
    }}>
      <h2 style={{ marginBottom: '20px', color: '#1e293b' }}>
        👆 Pointer Events Resize Demo
      </h2>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '1fr 300px', 
        gap: '30px',
        alignItems: 'start'
      }}>
        {/* Demo Area */}
        <div style={{
          border: '2px dashed #cbd5e1',
          borderRadius: '12px',
          padding: '40px',
          backgroundColor: 'white',
          position: 'relative',
          minHeight: '400px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div
            style={{
              position: 'relative',
              width: `${dimensions.width}px`,
              height: `${dimensions.height}px`,
              background: isResizing ? 
                'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)' : 
                'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
              border: isResizing ? '2px solid #3b82f6' : '1px solid #cbd5e1',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'column',
              gap: '10px',
              transition: isResizing ? 'none' : 'all 0.2s ease',
              boxShadow: isResizing ? 
                '0 10px 25px rgba(59, 130, 246, 0.2)' : 
                '0 4px 6px rgba(0, 0, 0, 0.05)',
              userSelect: 'none'
            }}
          >
            {/* Resize Handles */}
            {[
              { dir: 'nw', style: { top: '-4px', left: '-4px', cursor: 'nw-resize' } },
              { dir: 'ne', style: { top: '-4px', right: '-4px', cursor: 'ne-resize' } },
              { dir: 'sw', style: { bottom: '-4px', left: '-4px', cursor: 'sw-resize' } },
              { dir: 'se', style: { bottom: '-4px', right: '-4px', cursor: 'se-resize' } },
              { dir: 'n', style: { top: '-4px', left: '50%', transform: 'translateX(-50%)', cursor: 'n-resize' } },
              { dir: 's', style: { bottom: '-4px', left: '50%', transform: 'translateX(-50%)', cursor: 's-resize' } },
              { dir: 'w', style: { left: '-4px', top: '50%', transform: 'translateY(-50%)', cursor: 'w-resize' } },
              { dir: 'e', style: { right: '-4px', top: '50%', transform: 'translateY(-50%)', cursor: 'e-resize' } }
            ].map(({ dir, style }) => (
              <div
                key={dir}
                onPointerDown={(e) => handleResizeStart(e, dir)}
                style={{
                  position: 'absolute',
                  width: '10px',
                  height: '10px',
                  background: resizeDirection === dir ? '#1d4ed8' : '#3b82f6',
                  border: '2px solid white',
                  borderRadius: '3px',
                  zIndex: 999,
                  touchAction: 'none',
                  transition: 'all 0.2s ease',
                  ...style
                }}
                onPointerEnter={() => addLog(`🎯 Hover: ${dir}`)}
              />
            ))}

            {/* Content */}
            <div style={{
              fontSize: '18px',
              fontWeight: 'bold',
              color: isResizing ? '#3b82f6' : '#1e293b'
            }}>
              📦 Resizable Box
            </div>
            
            <div style={{
              fontSize: '14px',
              color: '#64748b',
              textAlign: 'center'
            }}>
              <div>Width: {dimensions.width}px</div>
              <div>Height: {dimensions.height}px</div>
              {isResizing && (
                <div style={{ marginTop: '5px', color: '#3b82f6', fontWeight: 'bold' }}>
                  🔄 Resizing: {resizeDirection}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Info Panel */}
        <div>
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '20px',
            border: '1px solid #e2e8f0',
            marginBottom: '20px'
          }}>
            <h3 style={{ margin: '0 0 15px 0', color: '#1e293b' }}>📊 Status</h3>
            <div style={{ fontSize: '14px', lineHeight: '1.6' }}>
              <div><strong>State:</strong> <span style={{ color: isResizing ? '#f59e0b' : '#10b981' }}>
                {isResizing ? '🔄 Resizing' : '✋ Ready'}
              </span></div>
              {resizeDirection && (
                <div><strong>Direction:</strong> <span style={{ color: '#3b82f6' }}>
                  {resizeDirection}
                </span></div>
              )}
              <div><strong>Size:</strong> {dimensions.width} × {dimensions.height}</div>
            </div>
          </div>

          <div style={{
            background: '#1e293b',
            borderRadius: '12px',
            padding: '15px',
            color: '#e2e8f0'
          }}>
            <h4 style={{ margin: '0 0 10px 0', color: '#f8fafc' }}>📝 Event Log</h4>
            <div style={{
              fontSize: '12px',
              fontFamily: 'Monaco, monospace',
              lineHeight: '1.4',
              maxHeight: '200px',
              overflow: 'auto'
            }}>
              {eventLog.length === 0 ? (
                <div style={{ color: '#64748b', fontStyle: 'italic' }}>
                  Start resizing to see events...
                </div>
              ) : (
                eventLog.map((message, index) => (
                  <div key={index} style={{ 
                    marginBottom: '2px',
                    opacity: 1 - (index * 0.1),
                    color: message.includes('started') ? '#10b981' :
                          message.includes('finished') ? '#3b82f6' :
                          message.includes('Hover') ? '#f59e0b' : '#e2e8f0'
                  }}>
                    {message}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      <div style={{ 
        marginTop: '30px', 
        padding: '20px',
        backgroundColor: 'white',
        borderRadius: '12px',
        border: '1px solid #e2e8f0'
      }}>
        <h3 style={{ margin: '0 0 15px 0', color: '#1e293b' }}>✨ Pointer Events Features:</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '10px' }}>
          <div>✅ Unified mouse + touch handling</div>
          <div>✅ Better ReactFlow compatibility</div>
          <div>✅ Pointer capture support</div>
          <div>✅ Touch-action: none cho mobile</div>
          <div>✅ Prevention của accidental scrolling</div>
          <div>✅ Consistent behavior across devices</div>
        </div>
      </div>

      <div style={{ 
        marginTop: '20px', 
        padding: '15px',
        backgroundColor: '#dbeafe',
        borderRadius: '8px',
        border: '1px solid #93c5fd'
      }}>
        <strong style={{ color: '#1e40af' }}>💡 Instructions:</strong>
        <span style={{ color: '#1e3a8a', marginLeft: '10px' }}>
          Drag từ các resize handles (squares) ở góc và cạnh để resize box. 
          Works với cả mouse và touch!
        </span>
      </div>
    </div>
  );
};

export default PointerEventDemo;