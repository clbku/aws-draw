import React, { useState, useRef, useCallback, type CSSProperties } from 'react';
import { Handle, Position } from '@xyflow/react';

interface CustomNodeProps {
  data: {
    label: string;
  };
  style?: React.CSSProperties;
  selected?: boolean;
}

const CustomNode: React.FC<CustomNodeProps> = ({ data, style, selected }) => {
  const [isResizing, setIsResizing] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 140, height: 48 });
  const nodeRef = useRef(null);

  // Custom resize với pointer events
  const handleResizeStart = useCallback((e: React.PointerEvent, direction: string) => {
    e.preventDefault();
    e.stopPropagation();
    
    setIsResizing(true);
    
    const startX = e.clientX;
    const startY = e.clientY;
    const startWidth = dimensions.width;
    const startHeight = dimensions.height;

    const handlePointerMove = (e: PointerEvent) => {
      const deltaX = e.clientX - startX;
      const deltaY = e.clientY - startY;
      
      let newWidth = startWidth;
      let newHeight = startHeight;

      // Calculate new dimensions based on resize direction
      switch (direction) {
        case 'se': // Southeast
          newWidth = Math.max(80, startWidth + deltaX);
          newHeight = Math.max(30, startHeight + deltaY);
          break;
        case 'sw': // Southwest
          newWidth = Math.max(80, startWidth - deltaX);
          newHeight = Math.max(30, startHeight + deltaY);
          break;
        case 'ne': // Northeast
          newWidth = Math.max(80, startWidth + deltaX);
          newHeight = Math.max(30, startHeight - deltaY);
          break;
        case 'nw': // Northwest
          newWidth = Math.max(80, startWidth - deltaX);
          newHeight = Math.max(30, startHeight - deltaY);
          break;
        case 'e': // East
          newWidth = Math.max(80, startWidth + deltaX);
          break;
        case 'w': // West
          newWidth = Math.max(80, startWidth - deltaX);
          break;
        case 'n': // North
          newHeight = Math.max(30, startHeight - deltaY);
          break;
        case 's': // South
          newHeight = Math.max(30, startHeight + deltaY);
          break;
      }

      // Apply max constraints
      newWidth = Math.min(400, newWidth);
      newHeight = Math.min(200, newHeight);

      setDimensions({ width: newWidth, height: newHeight });
    };

    const handlePointerUp = (e: PointerEvent) => {
      setIsResizing(false);
      // Release pointer capture
      (e.target as Element)?.releasePointerCapture?.(e.pointerId);
      document.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerup', handlePointerUp);
    };

    // Capture pointer để ensure events không bị lost
    const target = e.target as Element;
    if (target.setPointerCapture) {
      target.setPointerCapture(e.pointerId);
    }
    
    document.addEventListener('pointermove', handlePointerMove);
    document.addEventListener('pointerup', handlePointerUp);
  }, [dimensions]);

  // Base handle style với positioning chính xác
  const baseHandleStyle: CSSProperties = {
    background: '#64748b',
    border: '1px solid #ffffff',
    borderRadius: '2px',
    transition: 'all 0.2s ease',
    zIndex: 1001,
    position: 'absolute',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
  };

  // Handle styles cho từng vị trí - điều chỉnh cho scale 2x của ReactFlow
  const topHandleStyle: CSSProperties = {
    ...baseHandleStyle,
    width: '12px',
    height: '3px',
    top: '0px',
    left: '50%',
    transform: 'translateX(-50%) translateY(-50%)',
    borderRadius: '1.5px'
  };

  const bottomHandleStyle: CSSProperties = {
    ...baseHandleStyle,
    width: '12px',
    height: '3px',
    bottom: '0px',
    left: '50%',
    transform: 'translateX(-50%) translateY(50%)',
    borderRadius: '1.5px'
  };

  const leftHandleStyle: CSSProperties = {
    ...baseHandleStyle,
    width: '3px',
    height: '12px',
    left: '0px',
    top: '50%',
    transform: 'translateX(-50%) translateY(-50%)',
    borderRadius: '1.5px'
  };

  const rightHandleStyle: CSSProperties = {
    ...baseHandleStyle,
    width: '3px',
    height: '12px',
    right: '0px',
    top: '50%',
    transform: 'translateX(50%) translateY(-50%)',
    borderRadius: '1.5px'
  };

  return (
    <div 
      ref={nodeRef}
      className={`custom-node ${isResizing ? 'node-resizing' : ''}`}
      style={{
        ...style,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: `${dimensions.width}px`,
        height: `${dimensions.height}px`,
        boxSizing: 'border-box',
        border: selected ? '2px solid #3b82f6' : (style?.border || '1px solid #e5e7eb'),
        transition: isResizing ? 'none' : 'all 0.2s ease'
      }}
      onPointerDown={(e) => {
        // Ngăn node drag khi đang resize
        if (isResizing) {
          e.preventDefault();
          e.stopPropagation();
        }
      }}
    >
      {/* Custom Resize Handles với Pointer Events - chỉ hiển thị khi node được chọn */}
      {selected && (
        <>
          {/* Corner resize handles */}
          <div
            className="resize-handle resize-handle-nw"
            onPointerDown={(e) => handleResizeStart(e, 'nw')}
            style={{
              position: 'absolute',
              top: '-4px',
              left: '-4px',
              width: '8px',
              height: '8px',
              background: '#3b82f6',
              border: '1px solid #ffffff',
              borderRadius: '2px',
              cursor: 'nw-resize',
              zIndex: 9999,
              touchAction: 'none'
            }}
          />
          <div
            className="resize-handle resize-handle-ne"
            onPointerDown={(e) => handleResizeStart(e, 'ne')}
            style={{
              position: 'absolute',
              top: '-4px',
              right: '-4px',
              width: '8px',
              height: '8px',
              background: '#3b82f6',
              border: '1px solid #ffffff',
              borderRadius: '2px',
              cursor: 'ne-resize',
              zIndex: 9999,
              touchAction: 'none'
            }}
          />
          <div
            className="resize-handle resize-handle-sw"
            onPointerDown={(e) => handleResizeStart(e, 'sw')}
            style={{
              position: 'absolute',
              bottom: '-4px',
              left: '-4px',
              width: '8px',
              height: '8px',
              background: '#3b82f6',
              border: '1px solid #ffffff',
              borderRadius: '2px',
              cursor: 'sw-resize',
              zIndex: 9999,
              touchAction: 'none'
            }}
          />
          <div
            className="resize-handle resize-handle-se"
            onPointerDown={(e) => handleResizeStart(e, 'se')}
            style={{
              position: 'absolute',
              bottom: '-4px',
              right: '-4px',
              width: '8px',
              height: '8px',
              background: '#3b82f6',
              border: '1px solid #ffffff',
              borderRadius: '2px',
              cursor: 'se-resize',
              zIndex: 9999,
              touchAction: 'none'
            }}
          />
          
          {/* Edge resize handles */}
          <div
            className="resize-handle resize-handle-n"
            onPointerDown={(e) => handleResizeStart(e, 'n')}
            style={{
              position: 'absolute',
              top: '-4px',
              left: '25%',
              right: '25%',
              height: '8px',
              background: '#3b82f6',
              border: '1px solid #ffffff',
              borderRadius: '2px',
              cursor: 'n-resize',
              zIndex: 9999,
              touchAction: 'none'
            }}
          />
          <div
            className="resize-handle resize-handle-s"
            onPointerDown={(e) => handleResizeStart(e, 's')}
            style={{
              position: 'absolute',
              bottom: '-4px',
              left: '25%',
              right: '25%',
              height: '8px',
              background: '#3b82f6',
              border: '1px solid #ffffff',
              borderRadius: '2px',
              cursor: 's-resize',
              zIndex: 9999,
              touchAction: 'none'
            }}
          />
          <div
            className="resize-handle resize-handle-w"
            onPointerDown={(e) => handleResizeStart(e, 'w')}
            style={{
              position: 'absolute',
              left: '-4px',
              top: '25%',
              bottom: '25%',
              width: '8px',
              background: '#3b82f6',
              border: '1px solid #ffffff',
              borderRadius: '2px',
              cursor: 'w-resize',
              zIndex: 9999,
              touchAction: 'none'
            }}
          />
          <div
            className="resize-handle resize-handle-e"
            onPointerDown={(e) => handleResizeStart(e, 'e')}
            style={{
              position: 'absolute',
              right: '-4px',
              top: '25%',
              bottom: '25%',
              width: '8px',
              background: '#3b82f6',
              border: '1px solid #ffffff',
              borderRadius: '2px',
              cursor: 'e-resize',
              zIndex: 9999,
              touchAction: 'none'
            }}
          />
        </>
      )}
      {/* ReactFlow Handles */}
      <Handle
        type="target"
        position={Position.Top}
        id="top"
        style={topHandleStyle}
      />
      
      <Handle
        type="target" 
        position={Position.Left}
        id="left"
        style={leftHandleStyle}
      />
      
      {/* Node content */}
      <div style={{
        textAlign: 'center',
        whiteSpace: dimensions.width < 100 ? 'normal' : 'nowrap',
        overflow: 'hidden',  
        textOverflow: dimensions.width > 120 ? 'ellipsis' : 'clip',
        padding: `0 ${Math.max(8, Math.min(16, dimensions.width * 0.08))}px`,
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: `${Math.max(10, Math.min(16, dimensions.width * 0.095))}px`,
        fontWeight: '500',
        wordWrap: 'break-word',
        lineHeight: dimensions.height < 35 ? '1.1' : '1.3',
        pointerEvents: 'none'
      }}>
        {data.label}
      </div>
      
      <Handle
        type="source"
        position={Position.Right}
        id="right"
        style={rightHandleStyle}
      />
      
      <Handle
        type="source"
        position={Position.Bottom}
        id="bottom"
        style={bottomHandleStyle}
      />
    </div>
  );
};

export default CustomNode;
