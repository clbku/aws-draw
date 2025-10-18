import componentsConfig from '../config/components.json';

export interface AWSComponent {
  id: string;
  name: string;
  displayName: string;
  emoji: string;
  description: string;
  category: string;
  style: React.CSSProperties;
  nodeStyle: React.CSSProperties;
  dragColor: string;
}

export interface Config {
  awsComponents: AWSComponent[];
  defaultNodeStyle: React.CSSProperties;
  workspace: {
    dragOverStyle: React.CSSProperties;
    normalStyle: React.CSSProperties;
  };
  ui: {
    colors: Record<string, string>;
    buttons: Record<string, React.CSSProperties>;
  };
}

// Load config từ JSON file
export const getConfig = (): Config => {
  return componentsConfig as Config;
};

// Lấy tất cả AWS components
export const getAWSComponents = (): AWSComponent[] => {
  return getConfig().awsComponents;
};

// Lấy component theo ID
export const getComponentById = (id: string): AWSComponent | undefined => {
  return getAWSComponents().find(component => component.id === id);
};

// Lấy component theo name
export const getComponentByName = (name: string): AWSComponent | undefined => {
  return getAWSComponents().find(component => component.name === name);
};

// Lấy components theo category
export const getComponentsByCategory = (category: string): AWSComponent[] => {
  return getAWSComponents().filter(component => component.category === category);
};

// Lấy style cho workspace
export const getWorkspaceStyle = (isDragOver: boolean) => {
  const config = getConfig();
  return isDragOver ? config.workspace.dragOverStyle : config.workspace.normalStyle;
};

// Lấy button style theo type
export const getButtonStyle = (type: 'primary' | 'secondary' | 'success' | 'danger'): React.CSSProperties => {
  return getConfig().ui.buttons[type];
};

// Lấy color theo tên
export const getColor = (colorName: string): string => {
  return getConfig().ui.colors[colorName] || '#000000';
};

// Helper function để tạo node style từ component
export const createNodeStyle = (component: AWSComponent): React.CSSProperties => {
  return {
    ...component.nodeStyle,
    border: `2px solid ${component.dragColor}`,
  };
};

// Helper function để tạo drag data cho component
export const createDragData = (component: AWSComponent) => {
  return {
    id: component.id,
    name: component.name,
    color: component.dragColor,
    emoji: component.emoji
  };
};

// Convert component thành format cho DragDropTest
export const convertToDragItem = (component: AWSComponent) => {
  return {
    id: component.id,
    name: component.name,
    color: component.dragColor,
    emoji: component.emoji
  };
};

// Lấy default node style
export const getDefaultNodeStyle = (): React.CSSProperties => {
  return getConfig().defaultNodeStyle;
};