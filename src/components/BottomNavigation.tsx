import { Home, User, Settings, Shield } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

interface BottomNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  isAdmin: boolean;
}

export function BottomNavigation({ activeTab, onTabChange, isAdmin }: BottomNavigationProps) {
  const { t } = useLanguage();
  
  const tabs = [
    { id: "home", label: t.home, icon: Home },
    { id: "participation", label: t.participation, icon: User },
    ...(isAdmin ? [{ id: "admin", label: t.admin, icon: Shield }] : []),
    { id: "profile", label: t.profile, icon: Settings }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border">
      <div className="flex items-center justify-around py-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center justify-center p-2 min-w-0 flex-1 ${
                isActive 
                  ? "text-primary" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="h-5 w-5 mb-1" />
              <span className="text-xs truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}