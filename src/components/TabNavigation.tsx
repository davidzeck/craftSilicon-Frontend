interface Tab {
  id: string;
  label: string;
}

interface TabNavigationProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

export function TabNavigation({ tabs, activeTab, onTabChange }: TabNavigationProps) {
  return (
    <div className="flex border-b border-border-grey bg-light-grey">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`px-3 py-1 text-[11px] font-medium border-t border-l border-r border-border-grey -mb-px
            ${activeTab === tab.id
              ? 'bg-tab-bg text-primary-blue border-b-tab-bg'
              : 'bg-gray-200 text-text-dark hover:bg-gray-100'
            }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
