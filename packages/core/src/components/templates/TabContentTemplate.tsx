import { ReactNode } from 'react';

export interface TabContentTemplateProps {
  /** The content of the currently active tab */
  children: ReactNode;
  /** The index of the currently active tab */
  activeTab: number;
}

/**
 * Renders the content of the active tab.
 */
export default function TabContentTemplate(props: TabContentTemplateProps) {
  const { children, activeTab } = props;

  return (
    <div className='tab-content'>
      <div key={activeTab} className='tab-pane active'>
        {children}
      </div>
    </div>
  );
}
