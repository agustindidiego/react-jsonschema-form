import { useState, ReactNode } from 'react';
import TabHeaderTemplate from './TabHeaderTemplate';
import TabContentTemplate from './TabContentTemplate';

export interface TabsTemplateProps {
  /** The list of tabs to render */
  tabs: { title: string; content: ReactNode; [key: string]: any }[];
}

/**
 * Main container for tabs. Manages the active tab state and renders headers and content.
 */
export default function TabsTemplate(props: TabsTemplateProps) {
  const { tabs } = props;
  const [activeTab, setActiveTab] = useState(0);

  if (!tabs || tabs.length === 0) {
    return null;
  }

  const activeContent = tabs[activeTab].content;

  return (
    <div className='tabs-component'>
      <TabHeaderTemplate tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
      <TabContentTemplate activeTab={activeTab}>{activeContent}</TabContentTemplate>
    </div>
  );
}
