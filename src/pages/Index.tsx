import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import MailboxHeader from "@/components/MailboxHeader";
import EmailList from "@/components/EmailList";
import Pagination from "@/components/Pagination";

const Index = () => {
  const [activeMenuItem, setActiveMenuItem] = useState("mailbox");
  const [activeTab, setActiveTab] = useState("inbox");
  const [selectedEmails, setSelectedEmails] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  const handleEmailSelect = (emailId: string, selected: boolean) => {
    if (selected) {
      setSelectedEmails([...selectedEmails, emailId]);
    } else {
      setSelectedEmails(selectedEmails.filter(id => id !== emailId));
    }
  };

  const handleSelectAll = (selected: boolean) => {
    if (selected) {
      // Select all email IDs (in real app, this would come from your data)
      const allEmailIds = Array.from({ length: 10 }, (_, i) => (i + 1).toString());
      setSelectedEmails(allEmailIds);
    } else {
      setSelectedEmails([]);
    }
  };

  return (
    <div className="h-screen flex bg-background">
      <Sidebar 
        activeItem={activeMenuItem} 
        onItemClick={setActiveMenuItem} 
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <MailboxHeader 
          activeTab={activeTab}
          onTabChange={setActiveTab}
          selectedCount={selectedEmails.length}
        />
        
        <div className="flex-1 overflow-auto">
          <EmailList 
            selectedEmails={selectedEmails}
            onEmailSelect={handleEmailSelect}
            onSelectAll={handleSelectAll}
          />
        </div>
        
        <Pagination 
          currentPage={currentPage}
          totalPages={7}
          onPageChange={setCurrentPage}
          selectedCount={selectedEmails.length}
          totalItems={100}
        />
      </div>
    </div>
  );
};

export default Index;