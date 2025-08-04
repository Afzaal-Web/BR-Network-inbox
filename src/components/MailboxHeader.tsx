import { Search, Filter, SortAsc, Grid3X3, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

interface MailboxHeaderProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  selectedCount: number;
}

const MailboxHeader = ({ activeTab, onTabChange, selectedCount }: MailboxHeaderProps) => {
  const tabs = [
    { id: "inbox", label: "Inbox", count: null },
    { id: "sent", label: "Sent", count: null },
    { id: "trash", label: "Trash", count: null },
    { id: "archive", label: "Archive", count: null },
  ];

  return (
    <div className="bg-background border-b">
      {/* Header with title and search */}
      <div className="flex items-center justify-between p-6 border-b">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-semibold">Mailbox</h1>
          <Badge variant="secondary" className="text-xs">
            Inbox
          </Badge>
          <span className="text-sm text-muted-foreground">TestFlight</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input 
              placeholder="Global Search" 
              className="pl-10 w-64"
            />
          </div>
          <Button variant="default" className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            Compose
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center px-6 py-2">
        {tabs.map((tab) => (
          <Button
            key={tab.id}
            variant="ghost"
            className={`px-4 py-2 text-sm font-medium ${
              activeTab === tab.id
                ? "text-primary border-b-2 border-primary bg-primary/5"
                : "text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => onTabChange(tab.id)}
          >
            {tab.label}
            {tab.count && (
              <Badge variant="secondary" className="ml-2 text-xs">
                {tab.count}
              </Badge>
            )}
          </Button>
        ))}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between px-6 py-3 bg-table-header">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input 
              placeholder="Search" 
              className="pl-10 w-64 h-9"
            />
          </div>
          <Button variant="outline" size="sm" className="h-9">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" size="sm" className="h-9">
            <SortAsc className="w-4 h-4 mr-2" />
            Sort
          </Button>
          <Button variant="outline" size="sm" className="h-9">
            <Grid3X3 className="w-4 h-4 mr-2" />
            Columns
          </Button>
        </div>
        
        <div className="flex items-center gap-3">
          {selectedCount > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                {selectedCount} Selected
              </span>
              <Button variant="outline" size="sm" className="h-9">
                Selected Actions
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MailboxHeader;