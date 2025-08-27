"use client";

import React, { useState } from "react";
import {
  MessageCircle,
  Clock,
  AlertCircle,
  CheckCircle,
  Filter,
  Search,
  ArrowUp,
  ArrowDown,
  UserCircle,
  Calendar,
  MessageSquare,
  ChevronDown,
  ChevronUp,
  PhoneCall,
  Mail,
  Tag,
} from "lucide-react";
import { useRouter } from "next/navigation";

// Mock data for support tickets
const MOCK_TICKETS = [
  {
    id: "TICKET-7523",
    clientName: "Rahul Sharma",
    clientEmail: "rahul.s@example.com",
    clientPhone: "+91 98765 43210",
    date: "2023-10-15",
    lastUpdated: "2023-10-16",
    issue: "Cannot access my account after password reset",
    description: "I tried to reset my password but now I can't log in with the new password. I've tried multiple times but keep getting an error message.",
    category: "Account Access",
    priority: "High",
    status: "Open",
    messages: [
      {
        sender: "client",
        text: "I'm unable to log in after resetting my password. Can you please help?",
        timestamp: "2023-10-15T10:30:00"
      },
      {
        sender: "admin",
        text: "I understand the issue. Let me check what's happening with your account. Can you tell me what error message you're seeing?",
        timestamp: "2023-10-15T11:15:00"
      },
      {
        sender: "client",
        text: "It says 'Invalid credentials'. I'm sure I'm typing the new password correctly.",
        timestamp: "2023-10-15T11:30:00"
      }
    ]
  },
  {
    id: "TICKET-6891",
    clientName: "Priya Patel",
    clientEmail: "priya.p@example.com",
    clientPhone: "+91 87654 32109",
    date: "2023-10-10",
    lastUpdated: "2023-10-14",
    issue: "Payment declined but money deducted from bank",
    description: "I tried to make a purchase but it showed payment failed. However, the amount was deducted from my bank account. I need a refund urgently.",
    category: "Payment Issue",
    priority: "Critical",
    status: "In Progress",
    messages: [
      {
        sender: "client",
        text: "My payment failed but money was deducted. Please help!",
        timestamp: "2023-10-10T15:22:00"
      },
      {
        sender: "admin",
        text: "I apologize for the inconvenience. Can you please share your order number and transaction ID?",
        timestamp: "2023-10-10T16:05:00"
      },
      {
        sender: "client",
        text: "Order #45678 and transaction ID TXNID98765",
        timestamp: "2023-10-10T16:10:00"
      },
      {
        sender: "admin",
        text: "Thank you. I've verified the transaction and can see it was declined at our end but authorized at the bank. I've initiated a refund which should reflect in 2-3 business days. I'll keep this ticket open until you confirm the refund.",
        timestamp: "2023-10-14T11:30:00"
      }
    ]
  },
  {
    id: "TICKET-6542",
    clientName: "Amit Kumar",
    clientEmail: "amit.k@example.com",
    clientPhone: "+91 76543 21098",
    date: "2023-10-05",
    lastUpdated: "2023-10-05",
    issue: "Wrong product delivered",
    description: "I ordered organic apples but received regular ones. I need a replacement or refund.",
    category: "Order Issue",
    priority: "Medium",
    status: "Resolved",
    messages: [
      {
        sender: "client",
        text: "I received the wrong product. Can I get a replacement?",
        timestamp: "2023-10-05T09:15:00"
      },
      {
        sender: "admin",
        text: "I'm sorry about this mix-up. We can arrange for a replacement or refund. Which would you prefer?",
        timestamp: "2023-10-05T09:45:00"
      },
      {
        sender: "client",
        text: "I'd prefer a refund please.",
        timestamp: "2023-10-05T10:00:00"
      },
      {
        sender: "admin",
        text: "I've processed your refund. You should receive it in 3-5 business days. Is there anything else I can help you with?",
        timestamp: "2023-10-05T10:30:00"
      },
      {
        sender: "client",
        text: "No, that's all. Thank you for your help!",
        timestamp: "2023-10-05T10:35:00"
      }
    ]
  },
  {
    id: "TICKET-6123",
    clientName: "Sneha Gupta",
    clientEmail: "sneha.g@example.com",
    clientPhone: "+91 65432 10987",
    date: "2023-10-02",
    lastUpdated: "2023-10-03",
    issue: "App crashing on checkout",
    description: "Every time I try to checkout, the app crashes. I've tried reinstalling but the issue persists.",
    category: "Technical Issue",
    priority: "High",
    status: "Closed",
    messages: [
      {
        sender: "client",
        text: "Your app keeps crashing when I try to complete checkout.",
        timestamp: "2023-10-02T14:20:00"
      },
      {
        sender: "admin",
        text: "I'm sorry you're experiencing this issue. Could you please tell me what device and app version you're using?",
        timestamp: "2023-10-02T14:50:00"
      },
      {
        sender: "client",
        text: "I'm using an iPhone 12 with iOS 16.5 and your app version 3.2.1",
        timestamp: "2023-10-02T15:05:00"
      },
      {
        sender: "admin",
        text: "Thank you for that information. We've identified a bug in that version. Please update to the latest version 3.2.2 which was released yesterday and should fix this issue.",
        timestamp: "2023-10-03T09:30:00"
      },
      {
        sender: "client",
        text: "I've updated and it's working now. Thank you!",
        timestamp: "2023-10-03T10:15:00"
      }
    ]
  }
];

// Priority levels and their corresponding colors
const PRIORITY_COLORS = {
  Critical: "text-red-600 bg-red-100",
  High: "text-orange-600 bg-orange-100",
  Medium: "text-amber-600 bg-amber-100",
  Low: "text-green-600 bg-green-100"
};

// Status levels and their corresponding colors
const STATUS_COLORS = {
  Open: "text-blue-600 bg-blue-100",
  "In Progress": "text-purple-600 bg-purple-100",
  Resolved: "text-teal-600 bg-teal-100",
  Closed: "text-gray-600 bg-gray-100"
};

export default function SupportAdminPage() {
  const [tickets, setTickets] = useState(MOCK_TICKETS);
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterPriority, setFilterPriority] = useState("All");
  const [filterCategory, setFilterCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedTicket, setExpandedTicket] = useState(null);
  const [sortBy, setSortBy] = useState("date");
  const [sortDir, setSortDir] = useState("desc");
  const [newReply, setNewReply] = useState("");
  
  const router = useRouter();

  // Get all unique categories from tickets
  const categories = ["All", ...new Set(tickets.map(ticket => ticket.category))];
  
  // Filter tickets based on selected filters and search term
  const filteredTickets = tickets.filter(ticket => {
    // Filter by status
    if (filterStatus !== "All" && ticket.status !== filterStatus) return false;
    
    // Filter by priority
    if (filterPriority !== "All" && ticket.priority !== filterPriority) return false;
    
    // Filter by category
    if (filterCategory !== "All" && ticket.category !== filterCategory) return false;
    
    // Filter by search term
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      return (
        ticket.id.toLowerCase().includes(searchLower) ||
        ticket.clientName.toLowerCase().includes(searchLower) ||
        ticket.issue.toLowerCase().includes(searchLower) ||
        ticket.description.toLowerCase().includes(searchLower)
      );
    }
    
    return true;
  });
  
  // Sort tickets based on selected sort criteria
  const sortedTickets = [...filteredTickets].sort((a, b) => {
    switch (sortBy) {
      case "date":
        return sortDir === "asc" 
          ? new Date(a.date) - new Date(b.date)
          : new Date(b.date) - new Date(a.date);
      case "priority":
        const priorityOrder = { Critical: 3, High: 2, Medium: 1, Low: 0 };
        return sortDir === "asc"
          ? priorityOrder[a.priority] - priorityOrder[b.priority]
          : priorityOrder[b.priority] - priorityOrder[a.priority];
      case "status":
        const statusOrder = { Open: 3, "In Progress": 2, Resolved: 1, Closed: 0 };
        return sortDir === "asc"
          ? statusOrder[a.status] - statusOrder[b.status]
          : statusOrder[b.status] - statusOrder[a.status];
      default:
        return 0;
    }
  });
  
  // Handle sorting
  const handleSort = (field) => {
    if (sortBy === field) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortDir("desc");
    }
  };
  
  // Handle replying to a ticket
  const handleReply = (ticketId) => {
    if (!newReply.trim()) return;
    
    // Add the new reply to the messages
    const updatedTickets = tickets.map(ticket => {
      if (ticket.id === ticketId) {
        const updatedMessages = [
          ...ticket.messages,
          {
            sender: "admin",
            text: newReply,
            timestamp: new Date().toISOString()
          }
        ];
        
        return {
          ...ticket,
          messages: updatedMessages,
          lastUpdated: new Date().toISOString().split('T')[0]
        };
      }
      return ticket;
    });
    
    setTickets(updatedTickets);
    setNewReply("");
  };
  
  // Handle status change for a ticket
  const updateTicketStatus = (ticketId, newStatus) => {
    const updatedTickets = tickets.map(ticket => {
      if (ticket.id === ticketId) {
        return {
          ...ticket,
          status: newStatus,
          lastUpdated: new Date().toISOString().split('T')[0]
        };
      }
      return ticket;
    });
    
    setTickets(updatedTickets);
  };
  
  // Format date to be more readable
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  };
  
  // Format timestamp to be more readable
  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">
        Client Support Dashboard
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Filters and Search Column */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
            <div className="flex items-center mb-4">
              <Filter className="text-blue-500 mr-2" />
              <h2 className="text-xl font-semibold">Filters</h2>
            </div>
            
            <div className="mb-4">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search tickets..."
                  className="pl-10 w-full p-2 border rounded-md"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            
            <div className="mb-4">
              <h3 className="font-medium mb-2">Status</h3>
              <select 
                className="w-full p-2 border rounded-md"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="All">All Statuses</option>
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
                <option value="Closed">Closed</option>
              </select>
            </div>
            
            <div className="mb-4">
              <h3 className="font-medium mb-2">Priority</h3>
              <select 
                className="w-full p-2 border rounded-md"
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value)}
              >
                <option value="All">All Priorities</option>
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
            
            <div className="mb-4">
              <h3 className="font-medium mb-2">Category</h3>
              <select 
                className="w-full p-2 border rounded-md"
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
            
            <div className="mt-6">
              <h3 className="font-medium mb-2">Sort By</h3>
              <div className="flex flex-wrap gap-2">
                <button 
                  className={`px-3 py-1 rounded border ${sortBy === 'date' ? 'bg-blue-100 border-blue-300' : 'border-gray-300'}`}
                  onClick={() => handleSort('date')}
                >
                  Date {sortBy === 'date' && (sortDir === 'asc' ? '↑' : '↓')}
                </button>
                <button 
                  className={`px-3 py-1 rounded border ${sortBy === 'priority' ? 'bg-blue-100 border-blue-300' : 'border-gray-300'}`}
                  onClick={() => handleSort('priority')}
                >
                  Priority {sortBy === 'priority' && (sortDir === 'asc' ? '↑' : '↓')}
                </button>
                <button 
                  className={`px-3 py-1 rounded border ${sortBy === 'status' ? 'bg-blue-100 border-blue-300' : 'border-gray-300'}`}
                  onClick={() => handleSort('status')}
                >
                  Status {sortBy === 'status' && (sortDir === 'asc' ? '↑' : '↓')}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tickets List Column */}
        <div className="lg:col-span-9">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center mb-6">
              <MessageCircle className="text-indigo-500 mr-2" />
              <h2 className="text-xl font-semibold">Support Tickets</h2>
              <span className="ml-3 px-2 py-1 bg-indigo-100 text-indigo-800 text-sm rounded-full">
                {filteredTickets.length} tickets
              </span>
            </div>

            {filteredTickets.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500 mb-2">No tickets match your filters</p>
                <p className="text-sm text-gray-400">
                  Try adjusting your search or filter criteria
                </p>
              </div>
            ) : (
              <div className="divide-y divide-gray-200">
                {sortedTickets.map((ticket) => (
                  <div key={ticket.id} className="py-4">
                    <div
                      className="flex justify-between items-start cursor-pointer"
                      onClick={() => setExpandedTicket(expandedTicket === ticket.id ? null : ticket.id)}
                    >
                      <div className="flex items-start">
                        <div className={`mt-1 w-3 h-3 rounded-full ${ticket.status === 'Open' ? 'bg-red-500' : 
                                                                    ticket.status === 'In Progress' ? 'bg-amber-500' : 
                                                                    ticket.status === 'Resolved' ? 'bg-green-500' : 'bg-gray-500'} mr-3`}>
                        </div>
                        <div>
                          <div className="flex items-center">
                            <h3 className="font-medium mr-2">{ticket.issue}</h3>
                            <span className={`px-2 py-0.5 rounded-full text-xs ${PRIORITY_COLORS[ticket.priority]}`}>
                              {ticket.priority}
                            </span>
                          </div>
                          <div className="flex items-center text-sm text-gray-500 mt-1">
                            <span className="flex items-center">
                              <Tag className="h-3 w-3 mr-1" />
                              {ticket.id}
                            </span>
                            <span className="mx-2">•</span>
                            <span className="flex items-center">
                              <UserCircle className="h-3 w-3 mr-1" />
                              {ticket.clientName}
                            </span>
                            <span className="mx-2">•</span>
                            <span className="flex items-center">
                              <Calendar className="h-3 w-3 mr-1" />
                              {formatDate(ticket.date)}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <span className={`px-2 py-1 rounded-full text-xs mr-3 ${STATUS_COLORS[ticket.status]}`}>
                          {ticket.status}
                        </span>
                        <button className="text-gray-500">
                          {expandedTicket === ticket.id ? <ChevronUp /> : <ChevronDown />}
                        </button>
                      </div>
                    </div>

                    {expandedTicket === ticket.id && (
                      <div className="mt-4 pl-6">
                        <div className="p-4 bg-gray-50 rounded-lg mb-4">
                          <h4 className="font-medium mb-2">Ticket Details</h4>
                          <p className="text-sm mb-3">{ticket.description}</p>
                          
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
                            <div className="flex items-center text-sm">
                              <Calendar className="h-4 w-4 text-gray-500 mr-1" />
                              <span className="text-gray-600 mr-1">Opened:</span>
                              <span>{formatDate(ticket.date)}</span>
                            </div>
                            <div className="flex items-center text-sm">
                              <Clock className="h-4 w-4 text-gray-500 mr-1" />
                              <span className="text-gray-600 mr-1">Last Updated:</span>
                              <span>{formatDate(ticket.lastUpdated)}</span>
                            </div>
                            <div className="flex items-center text-sm">
                              <Tag className="h-4 w-4 text-gray-500 mr-1" />
                              <span className="text-gray-600 mr-1">Category:</span>
                              <span>{ticket.category}</span>
                            </div>
                          </div>
                          
                          <h4 className="font-medium mt-4 mb-2">Client Information</h4>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            <div className="flex items-center text-sm">
                              <UserCircle className="h-4 w-4 text-gray-500 mr-1" />
                              <span>{ticket.clientName}</span>
                            </div>
                            <div className="flex items-center text-sm">
                              <Mail className="h-4 w-4 text-gray-500 mr-1" />
                              <span>{ticket.clientEmail}</span>
                            </div>
                            <div className="flex items-center text-sm">
                              <PhoneCall className="h-4 w-4 text-gray-500 mr-1" />
                              <span>{ticket.clientPhone}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="mb-4">
                          <h4 className="font-medium mb-3">Conversation History</h4>
                          <div className="space-y-3">
                            {ticket.messages.map((message, index) => (
                              <div 
                                key={index}
                                className={`flex ${message.sender === 'admin' ? 'justify-end' : 'justify-start'}`}
                              >
                                <div 
                                  className={`max-w-3xl rounded-lg p-3 ${
                                    message.sender === 'admin' 
                                      ? 'bg-blue-100 text-blue-800' 
                                      : 'bg-gray-100 text-gray-800'
                                  }`}
                                >
                                  <p className="text-sm">{message.text}</p>
                                  <p className="text-xs text-right mt-1 opacity-70">
                                    {formatDate(message.timestamp)} {formatTime(message.timestamp)}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div className="mt-4">
                          <h4 className="font-medium mb-2">Reply to Client</h4>
                          <textarea
                            className="w-full p-3 border rounded-md mb-3"
                            rows="3"
                            placeholder="Type your reply here..."
                            value={newReply}
                            onChange={(e) => setNewReply(e.target.value)}
                          ></textarea>
                          
                          <div className="flex justify-between">
                            <div>
                              <select 
                                className="p-2 border rounded-md mr-2"
                                value={ticket.status}
                                onChange={(e) => updateTicketStatus(ticket.id, e.target.value)}
                              >
                                <option value="Open">Open</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Resolved">Resolved</option>
                                <option value="Closed">Closed</option>
                              </select>
                              <button 
                                className="border border-gray-300 text-gray-600 px-4 py-2 rounded-md"
                                onClick={() => setExpandedTicket(null)}
                              >
                                Cancel
                              </button>
                            </div>
                            <button 
                              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
                              onClick={() => handleReply(ticket.id)}
                            >
                              Send Reply
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Ticket Stats Summary */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Open Tickets</p>
              <p className="text-2xl font-bold">{tickets.filter(t => t.status === 'Open').length}</p>
            </div>
            <div className="p-3 bg-red-100 rounded-full">
              <AlertCircle className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">In Progress</p>
              <p className="text-2xl font-bold">{tickets.filter(t => t.status === 'In Progress').length}</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <Clock className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Resolved Today</p>
              <p className="text-2xl font-bold">{tickets.filter(t => 
                t.status === 'Resolved' && 
                t.lastUpdated === new Date().toISOString().split('T')[0]
              ).length}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Critical Issues</p>
              <p className="text-2xl font-bold">{tickets.filter(t => t.priority === 'Critical').length}</p>
            </div>
            <div className="p-3 bg-orange-100 rounded-full">
              <AlertCircle className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
