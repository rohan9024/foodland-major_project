"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  FileText,
  HelpCircle,
  MessageSquare,
  Plus,
  RefreshCw,
  Send,
  ShoppingBag,
  User,
} from "lucide-react";
import { toast } from "sonner";

// Mock request history data
const requestHistory = [
  {
    id: "REQ-1234",
    type: "Custom Order",
    subject: "Bulk order for upcoming event",
    status: "Completed",
    submitted: "2023-06-01T10:15:00",
    resolved: "2023-06-02T14:30:00",
    assignedTo: "Maria Rodriguez",
  },
  {
    id: "REQ-1235",
    type: "Support",
    subject: "Delivery scheduling issue",
    status: "In Progress",
    submitted: "2023-06-05T09:22:00",
    resolved: null,
    assignedTo: "John Smith",
  },
  {
    id: "REQ-1236",
    type: "Product Query",
    subject: "Availability of organic produce",
    status: "Completed",
    submitted: "2023-06-08T11:45:00",
    resolved: "2023-06-08T16:30:00",
    assignedTo: "Alex Johnson",
  },
  {
    id: "REQ-1237",
    type: "Custom Order",
    subject: "Special catering ingredients",
    status: "Pending",
    submitted: "2023-06-10T15:30:00",
    resolved: null,
    assignedTo: null,
  },
  {
    id: "REQ-1238",
    type: "Support",
    subject: "Website login issue",
    status: "Resolved",
    submitted: "2023-06-12T08:15:00",
    resolved: "2023-06-12T10:20:00",
    assignedTo: "Sarah Parker",
  },
];

export default function RequestsPage() {
  const [activeTab, setActiveTab] = useState("new");
  const [requestType, setRequestType] = useState("custom-order");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [quantity, setQuantity] = useState("");
  const [productName, setProductName] = useState("");
  const [preferredDelivery, setPreferredDelivery] = useState("");
  const [attachFile, setAttachFile] = useState<File | null>(null);
  const [selectedRequest, setSelectedRequest] = useState<
    (typeof requestHistory)[0] | null
  >(null);

  const handleResetForm = () => {
    setSubject("");
    setMessage("");
    setQuantity("");
    setProductName("");
    setPreferredDelivery("");
    setAttachFile(null);
  };

  const handleSubmitRequest = () => {
    // Validation
    if (!subject) {
      toast.error("Please enter a subject");
      return;
    }

    if (!message) {
      toast.error("Please enter a message");
      return;
    }

    if (requestType === "custom-order" && (!productName || !quantity)) {
      toast.error("Please fill in all required fields");
      return;
    }

    // In a real app, you would submit the form data to an API
    toast.success("Request submitted successfully!");
    handleResetForm();
    setActiveTab("history");
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "—";

    return new Date(dateString).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "numeric",
      hour12: true,
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Requests</h1>
          <p className="text-muted-foreground">
            Submit custom requests or get support
          </p>
        </div>
        <Button onClick={() => setActiveTab("new")}>
          <Plus className="h-4 w-4 mr-2" />
          New Request
        </Button>
      </div>

      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="space-y-4"
      >
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="new">New Request</TabsTrigger>
          <TabsTrigger value="history">Request History</TabsTrigger>
          <TabsTrigger value="active">Active Requests</TabsTrigger>
        </TabsList>

        <TabsContent value="new" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Submit a New Request</CardTitle>
              <CardDescription>
                Fill out the form below to submit your request
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="request-type">Request Type</Label>
                <Select value={requestType} onValueChange={setRequestType}>
                  <SelectTrigger id="request-type">
                    <SelectValue placeholder="Select request type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="custom-order">Custom Order</SelectItem>
                    <SelectItem value="product-query">Product Query</SelectItem>
                    <SelectItem value="support">Support</SelectItem>
                    <SelectItem value="feedback">Feedback</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  placeholder="Enter a subject for your request"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>

              {requestType === "custom-order" && (
                <div className="space-y-4 border rounded-lg p-4 bg-muted/20">
                  <h3 className="font-medium flex items-center">
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    Custom Order Details
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="product-name">Product Name</Label>
                      <Input
                        id="product-name"
                        placeholder="Product you want to order"
                        value={productName}
                        onChange={(e) => setProductName(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="quantity">Quantity</Label>
                      <Input
                        id="quantity"
                        type="text"
                        placeholder="How much do you need?"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="preferred-delivery">
                        Preferred Delivery Date
                      </Label>
                      <Input
                        id="preferred-delivery"
                        type="date"
                        value={preferredDelivery}
                        onChange={(e) => setPreferredDelivery(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  placeholder="Provide details about your request"
                  className="min-h-[120px]"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="attachment">Attachment (Optional)</Label>
                <Input
                  id="attachment"
                  type="file"
                  onChange={(e) => {
                    if (e.target.files && e.target.files.length > 0) {
                      setAttachFile(e.target.files[0]);
                    }
                  }}
                />
                <p className="text-xs text-muted-foreground">
                  Max file size: 10MB. Supported formats: PDF, JPG, PNG
                </p>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" onClick={handleResetForm}>
                Cancel
              </Button>
              <Button onClick={handleSubmitRequest}>
                <Send className="h-4 w-4 mr-2" />
                Submit Request
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Request History</CardTitle>
                  <CardDescription>
                    Your previously submitted requests
                  </CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Submitted</TableHead>
                    <TableHead>Resolved</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {requestHistory.map((request) => (
                    <TableRow key={request.id}>
                      <TableCell className="font-medium">
                        {request.id}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{request.type}</Badge>
                      </TableCell>
                      <TableCell>{request.subject}</TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            request.status === "Completed" ||
                            request.status === "Resolved"
                              ? "bg-emerald-500/10 text-emerald-600 border-emerald-300"
                              : request.status === "In Progress"
                              ? "bg-blue-500/10 text-blue-600 border-blue-300"
                              : "bg-amber-500/10 text-amber-600 border-amber-300"
                          }
                        >
                          {request.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{formatDate(request.submitted)}</TableCell>
                      <TableCell>{formatDate(request.resolved)}</TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedRequest(request)}
                        >
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {selectedRequest && (
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="flex items-center">
                      {selectedRequest.id}: {selectedRequest.subject}
                    </CardTitle>
                    <CardDescription>
                      {selectedRequest.type} • Submitted{" "}
                      {formatDate(selectedRequest.submitted)}
                    </CardDescription>
                  </div>
                  <Badge
                    variant="outline"
                    className={
                      selectedRequest.status === "Completed" ||
                      selectedRequest.status === "Resolved"
                        ? "bg-emerald-500/10 text-emerald-600 border-emerald-300"
                        : selectedRequest.status === "In Progress"
                        ? "bg-blue-500/10 text-blue-600 border-blue-300"
                        : "bg-amber-500/10 text-amber-600 border-amber-300"
                    }
                  >
                    {selectedRequest.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border rounded-lg p-4 space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <User className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <h4 className="font-medium">You</h4>
                        <span className="text-sm text-muted-foreground">
                          {formatDate(selectedRequest.submitted)}
                        </span>
                      </div>
                      <p className="text-sm mt-1">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Donec auctor, nisl eget ultricies tincidunt, nisl nisl
                        aliquam nisl, eget aliquam nisl nisl eget nisl.
                      </p>
                    </div>
                  </div>

                  {selectedRequest.status !== "Pending" && (
                    <div className="flex items-start gap-3">
                      <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                        <User className="h-4 w-4 text-foreground" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between">
                          <h4 className="font-medium">
                            {selectedRequest.assignedTo}
                          </h4>
                          <span className="text-sm text-muted-foreground">
                            {formatDate(
                              selectedRequest.resolved ||
                                selectedRequest.submitted
                            )}
                          </span>
                        </div>
                        <p className="text-sm mt-1">
                          Thank you for your request. We're working on it and
                          will update you as soon as possible.
                          {selectedRequest.status === "Completed" &&
                            " Your request has been completed."}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {(selectedRequest.status === "In Progress" ||
                  selectedRequest.status === "Pending") && (
                  <div className="space-y-2">
                    <Label htmlFor="reply">Reply</Label>
                    <Textarea
                      id="reply"
                      placeholder="Add more information to your request..."
                      className="min-h-[100px]"
                    />
                    <div className="flex justify-end">
                      <Button size="sm">
                        <Send className="h-4 w-4 mr-2" />
                        Send
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
              <CardFooter className="flex justify-between border-t">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedRequest(null)}
                >
                  Close
                </Button>
                {selectedRequest.status === "Completed" ||
                selectedRequest.status === "Resolved" ? (
                  <Button size="sm">
                    <FileText className="h-4 w-4 mr-2" />
                    Download Details
                  </Button>
                ) : (
                  <Button variant="destructive" size="sm">
                    Cancel Request
                  </Button>
                )}
              </CardFooter>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="active" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Active Requests</CardTitle>
              <CardDescription>Your current open requests</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {requestHistory.filter(
                (r) => r.status !== "Completed" && r.status !== "Resolved"
              ).length === 0 ? (
                <div className="text-center py-8">
                  <div className="bg-muted inline-flex h-12 w-12 rounded-full items-center justify-center mx-auto">
                    <CheckCircle2 className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <h3 className="mt-3 font-medium">No Active Requests</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    You don't have any active requests at the moment
                  </p>
                  <Button className="mt-4" onClick={() => setActiveTab("new")}>
                    <Plus className="h-4 w-4 mr-2" />
                    Create a New Request
                  </Button>
                </div>
              ) : (
                requestHistory
                  .filter(
                    (r) => r.status !== "Completed" && r.status !== "Resolved"
                  )
                  .map((request) => (
                    <div
                      key={request.id}
                      className="border rounded-lg overflow-hidden"
                    >
                      <div className="flex justify-between items-center p-4 bg-muted/30">
                        <div className="flex items-center gap-2">
                          <Badge
                            variant="outline"
                            className={
                              request.status === "In Progress"
                                ? "bg-blue-500/10 text-blue-600 border-blue-300"
                                : "bg-amber-500/10 text-amber-600 border-amber-300"
                            }
                          >
                            {request.status}
                          </Badge>
                          <h3 className="font-medium">{request.id}</h3>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedRequest(request)}
                        >
                          View Details
                        </Button>
                      </div>
                      <div className="p-4">
                        <div className="flex items-start gap-4">
                          <div>
                            {request.type === "Custom Order" ? (
                              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                                <ShoppingBag className="h-4 w-4 text-primary" />
                              </div>
                            ) : request.type === "Support" ? (
                              <div className="h-8 w-8 rounded-full bg-blue-500/10 flex items-center justify-center">
                                <HelpCircle className="h-4 w-4 text-blue-600" />
                              </div>
                            ) : (
                              <div className="h-8 w-8 rounded-full bg-amber-500/10 flex items-center justify-center">
                                <MessageSquare className="h-4 w-4 text-amber-600" />
                              </div>
                            )}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium">{request.subject}</h4>
                            <div className="flex gap-4 mt-1 text-sm text-muted-foreground">
                              <div className="flex items-center">
                                <Clock className="h-3 w-3 mr-1" />
                                {formatDate(request.submitted)}
                              </div>
                              {request.assignedTo && (
                                <div className="flex items-center">
                                  <User className="h-3 w-3 mr-1" />
                                  {request.assignedTo}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
