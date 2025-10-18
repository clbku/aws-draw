import { useState, useRef } from 'react';
import { getAWSComponents, convertToDragItem, getButtonStyle } from './utils/configManager';

interface DragItem {
  id: string;
  name: string;
  color: string;
  emoji: string;
}

// Load DRAG_ITEMS from config
const DRAG_ITEMS: DragItem[] = getAWSComponents().map(convertToDragItem);

interface DroppedItem {
  id: string;
  name: string;
  x: number;
  y: number;
  color: string;
  emoji: string;
}

export default function DragDropTest() {
  const [droppedItems, setDroppedItems] = useState<DroppedItem[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const [draggedItem, setDraggedItem] = useState<string | null>(null);
  const [logMessages, setLogMessages] = useState<string[]>([]);
  const dropZoneRef = useRef<HTMLDivElement>(null);

  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogMessages(prev => [`[${timestamp}] ${message}`, ...prev.slice(0, 9)]);
  };

  const handleDragStart = (item: DragItem) => {
    setDraggedItem(item.id);
    addLog(`🚀 Started dragging: ${item.name}`);
  };

  const handleDragEnd = () => {
    setDraggedItem(null);
    setDragOver(false);
    addLog(`🏁 Drag ended`);
  };

  const handleDrop = (e: React.DragEvent) => {
    console.log('🎯 Drop event triggered');
    e.preventDefault();
    setDragOver(false);
    
    try {
      const itemData = (e.dataTransfer as any).getData('application/json');
      console.log('📦 Retrieved data:', itemData);
      
      if (itemData && dropZoneRef.current) {
        const item = JSON.parse(itemData);
        const rect = (dropZoneRef.current as any).getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        console.log('📍 Drop position:', { x, y });
        
        const newItem: DroppedItem = {
          ...item,
          id: `${item.id}-${Date.now()}`,
          x: x - 30,
          y: y - 15,
        };
        
        setDroppedItems(prev => [...prev, newItem]);
        addLog(`✅ Dropped: ${item.name} at (${Math.round(x)}, ${Math.round(y)})`);
      } else {
        console.log('❌ No data or drop zone ref');
        addLog('❌ No data received or drop zone not found');
      }
    } catch (error) {
      console.error('❌ Drop error:', error);
      addLog(`❌ Drop error: ${error}`);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (!dragOver) {
      console.log('📍 Drag over drop zone');
      setDragOver(true);
      addLog(`📍 Drag over drop zone`);
    }
  };

  const handleDragLeave = (e: React.DragEvent) => {
    if (!(e.currentTarget as any).contains(e.relatedTarget)) {
      setDragOver(false);
      addLog(`📤 Left drop zone`);
    }
  };

  const clearDropZone = () => {
    setDroppedItems([]);
    addLog(`🧹 Cleared all items`);
  };

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: 'Arial, sans-serif' }}>
      {/* Sidebar with draggable items */}
      <div style={{
        width: '250px',
        backgroundColor: '#f8f9fa',
        padding: '20px',
        borderRight: '2px solid #dee2e6'
      }}>
        <h3 style={{ marginTop: 0, color: '#495057' }}>🧰 AWS Components</h3>
        
        {DRAG_ITEMS.map(item => (
          <div
            key={item.id}
            draggable={true}
            onDragStart={(e) => {
              console.log('🚀 Drag start for:', item.name);
              try {
                (e.dataTransfer as any).setData('application/json', JSON.stringify(item));
                (e.dataTransfer as any).effectAllowed = 'copy';
                handleDragStart(item);
              } catch (error) {
                console.error('❌ Drag start error:', error);
                addLog(`❌ Error starting drag: ${error}`);
              }
            }}
            onDragEnd={(e) => {
              console.log('🏁 Drag end');
              handleDragEnd();
            }}
            style={{
              padding: '15px',
              margin: '10px 0',
              backgroundColor: draggedItem === item.id ? '#e9ecef' : 'white',
              border: `2px solid ${item.color}`,
              borderRadius: '8px',
              cursor: 'grab',
              userSelect: 'none',
              transition: 'all 0.2s',
              transform: draggedItem === item.id ? 'scale(0.95)' : 'scale(1)',
            }}
          >
            <div style={{ fontSize: '20px', marginBottom: '5px' }}>{item.emoji}</div>
            <div style={{ fontWeight: 'bold', color: '#495057' }}>{item.name}</div>
          </div>
        ))}
        
        <button
          onClick={clearDropZone}
          style={getButtonStyle('danger')}
        >
          🗑️ Clear All
        </button>
      </div>

      {/* Main content area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Status bar */}
        <div style={{
          backgroundColor: '#343a40',
          color: 'white',
          padding: '10px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <strong>Drag & Drop Status:</strong> {
              dragOver ? '🟢 Ready to Drop' : 
              draggedItem ? '🟡 Dragging' : 
              '⚪ Idle'
            }
          </div>
          <div>Items Dropped: {droppedItems.length}</div>
        </div>

        {/* Drop zone */}
        <div
          ref={dropZoneRef}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          style={{
            flex: 1,
            position: 'relative',
            backgroundColor: dragOver ? '#e3f2fd' : '#ffffff',
            border: dragOver ? '3px dashed #2196f3' : '1px solid #dee2e6',
            margin: '20px',
            borderRadius: '10px',
            transition: 'all 0.3s ease'
          }}
        >
          {droppedItems.length === 0 && !dragOver && (
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              textAlign: 'center',
              color: '#6c757d',
              fontSize: '18px'
            }}>
              <div style={{ fontSize: '48px', marginBottom: '10px' }}>📋</div>
              <div>Drag AWS components here to test functionality</div>
            </div>
          )}

          {dragOver && (
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              textAlign: 'center',
              color: '#2196f3',
              fontSize: '24px',
              fontWeight: 'bold'
            }}>
              <div style={{ fontSize: '48px', marginBottom: '10px' }}>🎯</div>
              <div>Drop Here!</div>
            </div>
          )}

          {/* Render dropped items */}
          {droppedItems.map(item => (
            <div
              key={item.id}
              style={{
                position: 'absolute',
                left: `${item.x}px`,
                top: `${item.y}px`,
                padding: '10px 15px',
                backgroundColor: 'white',
                border: `2px solid ${item.color}`,
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                cursor: 'move',
                userSelect: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
              onDoubleClick={() => {
                setDroppedItems(prev => prev.filter(i => i.id !== item.id));
                addLog(`🗑️ Removed: ${item.name}`);
              }}
            >
              <span style={{ fontSize: '16px' }}>{item.emoji}</span>
              <span style={{ fontWeight: 'bold', fontSize: '14px' }}>{item.name}</span>
            </div>
          ))}
        </div>

        {/* Log panel */}
        <div style={{
          height: '200px',
          backgroundColor: '#f8f9fa',
          border: '1px solid #dee2e6',
          margin: '0 20px 20px 20px',
          borderRadius: '8px',
          overflow: 'hidden'
        }}>
          <div style={{
            backgroundColor: '#343a40',
            color: 'white',
            padding: '8px 15px',
            fontWeight: 'bold'
          }}>
            📝 Event Log (Real-time)
          </div>
          <div style={{
            height: 'calc(100% - 40px)',
            overflow: 'auto',
            padding: '10px',
            fontFamily: 'Monaco, monospace',
            fontSize: '12px',
            lineHeight: '1.4'
          }}>
            {logMessages.length === 0 ? (
              <div style={{ color: '#6c757d', fontStyle: 'italic' }}>
                Start dragging to see events...
              </div>
            ) : (
              logMessages.map((message, index) => (
                <div key={index} style={{ 
                  marginBottom: '2px',
                  opacity: 1 - (index * 0.1)
                }}>
                  {message}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}