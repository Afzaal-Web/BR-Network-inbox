import { useState } from "react";
import { Eye, Trash2, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Email {
  id: string;
  from: string;
  avatar: string;
  subject: string;
  description: string;
  date: string;
  isRead: boolean;
}

interface EmailListProps {
  selectedEmails: string[];
  onEmailSelect: (emailId: string, selected: boolean) => void;
  onSelectAll: (selected: boolean) => void;
}

const EmailList = ({ selectedEmails, onEmailSelect, onSelectAll }: EmailListProps) => {
  const [emails] = useState<Email[]>([
    {
      id: "1",
      from: "ABC Limo",
      avatar: "AL",
      subject: "Pickup Info Changed",
      description: "I need to change my pickup info from 102 Westfield to 103 Westfield",
      date: "Jun 21st, 2024",
      isRead: false
    },
    {
      id: "2",
      from: "ABC Limo",
      avatar: "AL",
      subject: "Pickup Info Changed",
      description: "I need to change my pickup info from 102 Westfield to 103 Westfield",
      date: "Jun 21st, 2024",
      isRead: false
    },
    {
      id: "3",
      from: "ABC Limo",
      avatar: "AL",
      subject: "Pickup Info Changed",
      description: "I need to change my pickup info from 102 Westfield to 103 Westfield",
      date: "Jun 21st, 2024",
      isRead: true
    },
    {
      id: "4",
      from: "ABC Limo",
      avatar: "AL",
      subject: "Pickup Info Changed",
      description: "I need to change my pickup info from 102 Westfield to 103 Westfield",
      date: "Jun 21st, 2024",
      isRead: false
    },
    {
      id: "5",
      from: "ABC Limo",
      avatar: "AL",
      subject: "Pickup Info Changed",
      description: "I need to change my pickup info from 102 Westfield to 103 Westfield",
      date: "Jun 21st, 2024",
      isRead: true
    },
    {
      id: "6",
      from: "ABC Limo",
      avatar: "AL",
      subject: "Pickup Info Changed",
      description: "I need to change my pickup info from 102 Westfield to 103 Westfield",
      date: "Jun 21st, 2024",
      isRead: true
    },
    {
      id: "7",
      from: "ABC Limo",
      avatar: "AL",
      subject: "Pickup Info Changed",
      description: "I need to change my pickup info from 102 Westfield to 103 Westfield",
      date: "Jun 21st, 2024",
      isRead: true
    },
    {
      id: "8",
      from: "ABC Limo",
      avatar: "AL",
      subject: "Pickup Info Changed",
      description: "I need to change my pickup info from 102 Westfield to 103 Westfield",
      date: "Jun 21st, 2024",
      isRead: true
    },
    {
      id: "9",
      from: "ABC Limo",
      avatar: "AL",
      subject: "Pickup Info Changed",
      description: "I need to change my pickup info from 102 Westfield to 103 Westfield",
      date: "Jun 21st, 2024",
      isRead: true
    },
    {
      id: "10",
      from: "ABC Limo",
      avatar: "AL",
      subject: "Pickup Info Changed",
      description: "I need to change my pickup info from 102 Westfield to 103 Westfield",
      date: "Jun 21st, 2024",
      isRead: true
    }
  ]);

  const allSelected = emails.length > 0 && selectedEmails.length === emails.length;
  const someSelected = selectedEmails.length > 0 && selectedEmails.length < emails.length;

  return (
    <div className="bg-background">
      {/* Table Header */}
      <div className="flex items-center px-6 py-3 border-b bg-table-header text-sm font-medium text-muted-foreground">
        <div className="w-10">
          <Checkbox 
            checked={allSelected || someSelected}
            onCheckedChange={(checked) => onSelectAll(checked as boolean)}
          />
        </div>
        <div className="flex-1 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <span className="min-w-[100px]">From</span>
            <span className="min-w-[200px]">Description</span>
            <span className="min-w-[120px]">Date</span>
          </div>
          <span className="min-w-[80px] text-right">Actions</span>
        </div>
      </div>

      {/* Email List */}
      <div className="divide-y">
        {emails.map((email) => (
          <div 
            key={email.id}
            className={`flex items-center px-6 py-4 hover:bg-table-row-hover transition-colors ${
              !email.isRead ? "bg-primary/5" : ""
            }`}
          >
            <div className="w-10">
              <Checkbox 
                checked={selectedEmails.includes(email.id)}
                onCheckedChange={(checked) => onEmailSelect(email.id, checked as boolean)}
              />
            </div>
            
            <div className="flex-1 flex items-center justify-between">
              <div className="flex items-center gap-8">
                {/* From */}
                <div className="min-w-[100px] flex items-center gap-3">
                  <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center text-xs font-medium">
                    {email.avatar}
                  </div>
                  <div>
                    <div className={`text-sm ${!email.isRead ? "font-semibold" : "font-medium"}`}>
                      {email.from}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      abc@example.com
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="min-w-[200px] flex items-center gap-3">
                  <div className="w-2 h-2 bg-warning rounded-full" />
                  <div>
                    <div className={`text-sm ${!email.isRead ? "font-semibold" : "font-medium"}`}>
                      {email.subject}
                    </div>
                    <div className="text-xs text-muted-foreground truncate max-w-[300px]">
                      {email.description}
                    </div>
                  </div>
                </div>

                {/* Date */}
                <div className="min-w-[120px]">
                  <span className="text-sm text-muted-foreground">{email.date}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="min-w-[80px] flex items-center justify-end gap-2">
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <Eye className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-destructive hover:text-destructive">
                  <Trash2 className="w-4 h-4" />
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Copy Email</DropdownMenuItem>
                    <DropdownMenuItem>Mark as Read</DropdownMenuItem>
                    <DropdownMenuItem>Archive</DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmailList;