import { useState, useCallback, useRef } from 'react';
import { ReactFlow, applyNodeChanges, applyEdgeChanges, addEdge, useReactFlow, ConnectionLineType } from '@xyflow/react';
import type { Node, Edge } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import './App.css';
import DragDropTest from './DragDropTest';
import CustomNode from './components/CustomNode';
import ResizeDemo from './components/ResizeDemo';
import PointerEventDemo from './components/PointerEventDemo';
import { getAWSComponents, getButtonStyle, getWorkspaceStyle, getDefaultNodeStyle, createNodeStyle, getComponentByName } from './utils/configManager';

// Define node types
const nodeTypes = {
  custom: CustomNode,
};
 
const initialNodes: Node[] = [
  { 
    id: 'n1',
    type: 'custom',
    position: { x: 200, y: 50 }, 
    data: { label: '⚡ Welcome Node' },
    style: {
      background: '#3b82f6',
      color: 'white',
      border: '1px solid #2563eb',
      borderRadius: '4px',
      padding: '12px 16px',
      fontSize: '13px',
      fontWeight: '500',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
    }
  },
  { 
    id: 'n2',
    type: 'custom',
    position: { x: 200, y: 250 }, 
    data: { label: '▦ Drag components here' },
    style: {
      background: '#06b6d4',
      color: 'white',
      border: '1px solid #0891b2',
      borderRadius: '4px',
      padding: '12px 16px',
      fontSize: '13px',
      fontWeight: '500',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
    }
  },
];
const initialEdges: Edge[] = [{ 
  id: 'n1-n2', 
  source: 'n1', 
  sourceHandle: 'bottom',
  target: 'n2', 
  targetHandle: 'top',
  style: { stroke: '#64748b', strokeWidth: 2 } 
}];
 
function FlowWrapper({ onShowTestView, onShowResizeDemo, onShowPointerDemo }: { 
  onShowTestView: () => void;
  onShowResizeDemo: () => void;
  onShowPointerDemo: () => void;
}) {
  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);
  const [isDragOver, setIsDragOver] = useState(false);
  const workspaceRef = useRef(null);
  
  // Sử dụng ReactFlowInstance thay vì hook
  const [reactFlowInstance, setReactFlowInstance] = useState<any>(null);
 
  const onNodesChange = useCallback(
    (changes: any) => setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot)),
    [],
  );
  const onEdgesChange = useCallback(
    (changes: any) => setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
    [],
  );
  const onConnect = useCallback(
    (params: any) => setEdges((edgesSnapshot) => addEdge({ 
      ...params, 
      style: { stroke: '#64748b', strokeWidth: 2 },
      type: 'smoothstep'
    }, edgesSnapshot)),
    [],
  );
 
  return (
      <div className="app-container">
        {/* Modern Header */}
        <header className="modern-header">
          <div className="header-content">
            <div className="logo-section">
              <div className="logo-icon">⚡</div>
              <div className="logo-text">
                <h1 className="app-title">AWS Architecture Designer</h1>
                <p className="app-subtitle">Professional Cloud Diagramming</p>
              </div>
            </div>
            
            <div className="header-controls">
              <div className="status-indicators">
                <div className={`status-dot ${isDragOver ? 'active' : ''}`}></div>
                <span className="status-text">
                  {isDragOver ? 'Drop Zone Active' : 'Ready to Build'}
                </span>
                <div className="node-counter">
                  <span className="counter-icon">●</span>
                  <span>{nodes.length} Components</span>
                </div>
              </div>
              
              <div className="action-buttons">
                <button
                  onClick={onShowTestView}
                  className="header-btn primary"
                >
                  <span className="btn-icon">⚙</span>
                  Test View
                </button>
                <button
                  onClick={onShowResizeDemo}
                  className="header-btn primary"
                  style={{ background: '#10b981' }}
                >
                  <span className="btn-icon">🔧</span>
                  Resize Demo
                </button>
                <button
                  onClick={onShowPointerDemo}
                  className="header-btn primary"
                  style={{ background: '#f59e0b' }}
                >
                  <span className="btn-icon">👆</span>
                  Pointer Demo
                </button>
                <button 
                  onClick={() => {
                    setNodes(initialNodes);
                    setEdges(initialEdges);
                    console.log('🔄 Reset to initial state');
                  }}
                  className="header-btn secondary"
                >
                  <span className="btn-icon">↻</span>
                  Reset
                </button>
              </div>
            </div>
          </div>
        </header>

        <main className="main-content">
          {/* Modern Sidebar */}
          <aside className="modern-sidebar">
            <div className="sidebar-header">
              <h2 className="sidebar-title">
                <span className="title-icon">▦</span>
                AWS Components
              </h2>
              <p className="sidebar-subtitle">Drag components to the canvas</p>
            </div>
            
            <div className="components-grid">
              {getAWSComponents().map((component) => (
                <div 
                  key={component.id}
                  draggable={true}
                  className="component-card"
                  style={{
                    background: component.style.background,
                    borderColor: component.dragColor
                  }}
                  onDragStart={(e) => {
                    console.log(`🚀 Main View: Drag start ${component.name}`);
                    if (e.dataTransfer) {
                      (e.dataTransfer as any).setData('application/widget', component.name);
                      (e.dataTransfer as any).effectAllowed = 'copy';
                    }
                  }}

                >
                  <div className="component-icon">{component.emoji}</div>
                  <div className="component-info">
                    <h3 className="component-name">{component.name}</h3>
                    <p className="component-desc">{component.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </aside>

          {/* Modern Canvas */}
          <section className="canvas-container">
            <div className="canvas-header">
              <h2 className="canvas-title">
                <span className="canvas-icon">◊</span>
                Design Canvas
              </h2>
              <div className="canvas-controls">
                <button 
                  className="canvas-btn"
                  onClick={() => reactFlowInstance?.fitView({ padding: 0.2 })}
                >
                  <span>⌕</span> Fit View
                </button>
                <button 
                  className="canvas-btn"
                  onClick={() => {
                    const newNodes = nodes.map(node => ({
                      ...node,
                      position: {
                        x: Math.random() * 500,
                        y: Math.random() * 300
                      }
                    }));
                    setNodes(newNodes);
                  }}
                >
                  <span>⧉</span> Shuffle
                </button>
              </div>
            </div>
            
            <div
              ref={workspaceRef}
              className={`modern-workspace ${isDragOver ? 'drag-over' : ''}`}
              onDrop={(event) => {
                event.preventDefault();
                setIsDragOver(false);
                
                const widgetType = (event.dataTransfer as any)?.getData('application/widget');
                console.log('🎯 Drop detected:', widgetType);
                
                if (widgetType && reactFlowInstance) {
                  // More precise positioning calculation
                  
                  // Convert to flow coordinates more accurately
                  const position = reactFlowInstance.screenToFlowPosition({
                    x: event.clientX,
                    y: event.clientY,
                  });
                  
                  // Adjust position to center the node on cursor
                  const adjustedPosition = {
                    x: position.x - 60, // Half of typical node width
                    y: position.y - 20  // Half of typical node height
                  };
                  
                  const component = getComponentByName(widgetType);
                  const nodeStyle = component ? {
                    ...createNodeStyle(component)
                  } : getDefaultNodeStyle();
                  
                  const newNode: Node = {
                    id: `node_${Date.now()}`,
                    type: 'custom',
                    position: adjustedPosition,
                    data: { 
                      label: component ? `${component.emoji} ${component.name}` : widgetType 
                    },
                    style: nodeStyle
                  };
                  
                  console.log('✅ Adding new node at position:', adjustedPosition);
                  setNodes((prev: any) => [...prev, newNode]);
                }
              }}
              onDragOver={(event) => {
                event.preventDefault();
                setIsDragOver(true);
              }}
              onDragLeave={(event) => {
                if (!(event.currentTarget as any).contains(event.relatedTarget)) {
                  setIsDragOver(false);
                }
              }}
            >
              <ReactFlow
                nodes={nodes}
                edges={edges}
                nodeTypes={nodeTypes}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onInit={setReactFlowInstance}
                fitView
                attributionPosition="bottom-left"
                className="modern-react-flow"
                connectionLineType={ConnectionLineType.SmoothStep}
                defaultEdgeOptions={{
                  type: 'smoothstep',
                  style: { stroke: '#64748b', strokeWidth: 2 }
                }}
                nodesDraggable
                nodesConnectable
                elementsSelectable
              />
              
              {/* Drop Indicator */}
              {isDragOver && (
                <div className="drop-indicator">
                  <div className="drop-icon">⊕</div>
                  <p className="drop-text">Drop component here</p>
                </div>
              )}
            </div>
          </section>
        </main>
      </div>
  );
}

export default function App() {
  const [showTestView, setShowTestView] = useState(false);
  const [showResizeDemo, setShowResizeDemo] = useState(false);
  const [showPointerDemo, setShowPointerDemo] = useState(false);

  if (showPointerDemo) {
    return (
      <div className="app-container">
        <header className="modern-header test-header">
          <div className="header-content">
            <div className="logo-section">
              <div className="logo-icon">👆</div>
              <div className="logo-text">
                <h1 className="app-title">Pointer Events Demo</h1>
                <p className="app-subtitle">Modern Touch & Mouse Handling</p>
              </div>
            </div>
            
            <div className="header-controls">
              <button
                onClick={() => setShowPointerDemo(false)}
                className="header-btn primary"
              >
                <span className="btn-icon">🎨</span>
                Back to Canvas
              </button>
            </div>
          </div>
        </header>
        <div className="test-content">
          <PointerEventDemo />
        </div>
      </div>
    );
  }

  if (showResizeDemo) {
    return (
      <div className="app-container">
        <header className="modern-header test-header">
          <div className="header-content">
            <div className="logo-section">
              <div className="logo-icon">🔧</div>
              <div className="logo-text">
                <h1 className="app-title">Resize Library Demo</h1>
                <p className="app-subtitle">React re-resizable Showcase</p>
              </div>
            </div>
            
            <div className="header-controls">
              <button
                onClick={() => setShowResizeDemo(false)}
                className="header-btn primary"
              >
                <span className="btn-icon">🎨</span>
                Back to Canvas
              </button>
            </div>
          </div>
        </header>
        <div className="test-content">
          <ResizeDemo />
        </div>
      </div>
    );
  }

  if (showTestView) {
    return (
      <div className="app-container">
        <header className="modern-header test-header">
          <div className="header-content">
            <div className="logo-section">
              <div className="logo-icon">⚙</div>
              <div className="logo-text">
                <h1 className="app-title">Component Testing Lab</h1>
                <p className="app-subtitle">Drag & Drop Functionality Test</p>
              </div>
            </div>
            
            <div className="header-controls">
              <button
                onClick={() => setShowTestView(false)}
                className="header-btn primary"
              >
                <span className="btn-icon">🎨</span>
                Design Canvas
              </button>
            </div>
          </div>
        </header>
        <div className="test-content">
          <DragDropTest />
        </div>
      </div>
    );
  }

  return (
    <FlowWrapper 
      onShowTestView={() => setShowTestView(true)} 
      onShowResizeDemo={() => setShowResizeDemo(true)}
      onShowPointerDemo={() => setShowPointerDemo(true)}
    />
  );
}
