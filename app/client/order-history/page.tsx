"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Calendar,
  Download,
  Eye,
  Filter,
  RefreshCw,
  Search,
  ShoppingCart,
  Truck,
} from "lucide-react";
import { toast } from "sonner";

// Mock order history data
const orders = [
  {
    id: "ORD-12345",
    date: "2023-06-12",
    status: "Delivered",
    total: 2456.78,
    items: 23,
    paymentStatus: "Paid",
    invoice: true,
    description: "Weekly Produce Delivery",
  },
  {
    id: "ORD-12344",
    date: "2023-06-10",
    status: "Delivered",
    total: 1234.56,
    items: 12,
    paymentStatus: "Paid",
    invoice: true,
    description: "Dairy and Bread Package",
  },
  {
    id: "ORD-12343",
    date: "2023-06-05",
    status: "Delivered",
    total: 3789.5,
    items: 18,
    paymentStatus: "Paid",
    invoice: true,
    description: "Monthly Protein Supply",
  },
  {
    id: "ORD-12342",
    date: "2023-05-28",
    status: "Delivered",
    total: 1876.45,
    items: 15,
    paymentStatus: "Paid",
    invoice: true,
    description: "Beverages and Snacks",
  },
  {
    id: "ORD-12341",
    date: "2023-05-20",
    status: "Delivered",
    total: 2345.67,
    items: 20,
    paymentStatus: "Paid",
    invoice: true,
    description: "Weekly Produce Delivery",
  },
  {
    id: "ORD-12340",
    date: "2023-05-15",
    status: "Cancelled",
    total: 876.54,
    items: 8,
    paymentStatus: "Refunded",
    invoice: true,
    description: "Specialty Items",
  },
  {
    id: "ORD-12339",
    date: "2023-05-12",
    status: "Delivered",
    total: 1543.21,
    items: 14,
    paymentStatus: "Paid",
    invoice: true,
    description: "Dairy and Bread Package",
  },
  {
    id: "ORD-12338",
    date: "2023-05-05",
    status: "Delivered",
    total: 3456.78,
    items: 25,
    paymentStatus: "Paid",
    invoice: true,
    description: "Full Kitchen Restock",
  },
  {
    id: "ORD-12337",
    date: "2023-04-28",
    status: "Delivered",
    total: 1987.65,
    items: 17,
    paymentStatus: "Paid",
    invoice: true,
    description: "Weekly Produce Delivery",
  },
  {
    id: "ORD-12336",
    date: "2023-04-20",
    status: "Delivered",
    total: 2198.45,
    items: 19,
    paymentStatus: "Paid",
    invoice: true,
    description: "Meat and Seafood Bundle",
  },
];

export default function OrderHistoryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState<(typeof orders)[0] | null>(
    null
  );
  const [dialogOpen, setDialogOpen] = useState(false);

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "All" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleViewOrder = (order: (typeof orders)[0]) => {
    setSelectedOrder(order);
    setDialogOpen(true);
  };

  const handleReorder = (order: (typeof orders)[0]) => {
    // In a real app, you would create a new order based on the old one
    toast.success(`Reordering items from ${order.id}`);
  };

  const handleDownloadInvoice = (orderId: string) => {
    // In a real app, you would download the actual invoice
    toast.success(`Downloading invoice for ${orderId}`);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Order History</h1>
          <p className="text-muted-foreground">
            View and manage your past orders
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Calendar className="h-4 w-4 mr-2" />
            Date Range
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search by order ID or description..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Statuses</SelectItem>
            <SelectItem value="Delivered">Delivered</SelectItem>
            <SelectItem value="Processing">Processing</SelectItem>
            <SelectItem value="Cancelled">Cancelled</SelectItem>
            <SelectItem value="Refunded">Refunded</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Orders</TabsTrigger>
          <TabsTrigger value="recent">Recent (30 days)</TabsTrigger>
          <TabsTrigger value="recurring">Recurring</TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="space-y-4">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">{order.id}</TableCell>
                      <TableCell>
                        {new Date(order.date).toLocaleDateString()}
                      </TableCell>
                      <TableCell>{order.description}</TableCell>
                      <TableCell>{order.items}</TableCell>
                      <TableCell>${order.total.toFixed(2)}</TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            order.status === "Delivered"
                              ? "bg-emerald-500/10 text-emerald-600 border-emerald-300"
                              : order.status === "Processing"
                              ? "bg-blue-500/10 text-blue-600 border-blue-300"
                              : order.status === "Cancelled"
                              ? "bg-rose-500/10 text-rose-600 border-rose-300"
                              : "bg-amber-500/10 text-amber-600 border-amber-300"
                          }
                        >
                          {order.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleViewOrder(order)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDownloadInvoice(order.id)}
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleReorder(order)}
                          >
                            <RefreshCw className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious href="#" />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#" isActive>
                  1
                </PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#">2</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#">3</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
              <PaginationItem>
                <PaginationNext href="#" />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </TabsContent>

        <TabsContent value="recent">
          <Card>
            <CardHeader>
              <CardTitle>Recent Orders (Last 30 Days)</CardTitle>
              <CardDescription>Your orders from the past month</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center text-muted-foreground py-4">
                Showing orders from the last 30 days
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recurring">
          <Card>
            <CardHeader>
              <CardTitle>Recurring Orders</CardTitle>
              <CardDescription>Your scheduled recurring orders</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center text-muted-foreground py-4">
                You don't have any recurring orders set up yet.
              </p>
              <div className="flex justify-center mt-2">
                <Button>Set Up Recurring Order</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Order Details</DialogTitle>
            <DialogDescription>
              Complete information about your order
            </DialogDescription>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Order ID</p>
                  <p className="font-medium">{selectedOrder.id}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Date</p>
                  <p className="font-medium">
                    {new Date(selectedOrder.date).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <Badge
                    variant="outline"
                    className={
                      selectedOrder.status === "Delivered"
                        ? "bg-emerald-500/10 text-emerald-600 border-emerald-300"
                        : selectedOrder.status === "Processing"
                        ? "bg-blue-500/10 text-blue-600 border-blue-300"
                        : selectedOrder.status === "Cancelled"
                        ? "bg-rose-500/10 text-rose-600 border-rose-300"
                        : "bg-amber-500/10 text-amber-600 border-amber-300"
                    }
                  >
                    {selectedOrder.status}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Payment</p>
                  <p className="font-medium">{selectedOrder.paymentStatus}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Items</p>
                  <p className="font-medium">{selectedOrder.items}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Amount</p>
                  <p className="font-medium">
                    ${selectedOrder.total.toFixed(2)}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Description</p>
                <p className="font-medium">{selectedOrder.description}</p>
              </div>

              <div className="bg-muted p-4 rounded-lg">
                <p className="text-sm font-medium">Delivery Address</p>
                <p className="text-sm">Starbucks Corporate HQ</p>
                <p className="text-sm">2401 Utah Avenue South</p>
                <p className="text-sm">Seattle, WA 98134</p>
              </div>

              <div>
                <p className="text-sm font-medium">Order Items</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Full list of items included in this order
                </p>
              </div>
            </div>
          )}
          <DialogFooter className="flex flex-col sm:flex-row gap-2">
            <Button
              variant="outline"
              onClick={() =>
                selectedOrder && handleDownloadInvoice(selectedOrder.id)
              }
            >
              <Download className="h-4 w-4 mr-2" />
              Download Invoice
            </Button>
            <Button
              onClick={() => selectedOrder && handleReorder(selectedOrder)}
            >
              <ShoppingCart className="h-4 w-4 mr-2" />
              Reorder
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
