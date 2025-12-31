export interface TabHeaderTemplateProps {
  /** The list of tab objects containing title and other data */
  tabs: { title: string; [key: string]: any }[];
  /** The index of the currently active tab */
  activeTab: number;
  /** Callback to handle tab changes */
  onTabChange: (index: number) => void;
}

/**
 * Renders the headers (buttons) for the tabs.
 */
export default function TabHeaderTemplate(props: TabHeaderTemplateProps) {
  const { tabs, activeTab, onTabChange } = props;

  return (
    <ul className='nav nav-tabs'>
      {tabs.map((tab, index) => (
        <li key={index} className={activeTab === index ? 'active' : ''}>
          <a
            href='#'
            onClick={(e) => {
              e.preventDefault();
              onTabChange(index);
            }}
          >
            {tab.title}
          </a>
        </li>
      ))}
    </ul>
  );
}
