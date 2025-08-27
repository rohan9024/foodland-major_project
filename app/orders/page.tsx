"use client"

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Download,
  Eye,
  Filter,
  MoreVertical,
  Plus,
  RefreshCw,
  Search,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CSVExport from "../../CSVExport";
import { collection, addDoc, getDocs } from "firebase/firestore";
import { db } from "../../firebase";
import Papa from "papaparse";
import { useState, useEffect } from "react";


export default function OrdersPage() {
  
  const [orders, setOrders] = useState([]);
  const [fetch, setFetch] = useState(false);

  useEffect(() => {
      if (!fetch) {
          const fetchOrders = async () => {
              try {
                  const querySnapshot = await getDocs(collection(db, "orders"));
                  const fetchedOrders = [];

                  querySnapshot.forEach((doc) => {
                      const data = doc.data();
                      fetchedOrders.push({
                          id: data.id,
                          customer: data.customer,
                          date: data.date,
                          amount: data.amount,
                          status: data.status,
                          items: data.items,
                          delivery: data.delivery
                      });
                  });

                  setOrders(fetchedOrders);
                  setFetch(true);
              } catch (error) {
                  console.error("Error fetching orders:", error);
              }
          };

          fetchOrders();
      }
  }, [fetch]);

  
  return (
    <div className="flex flex-col gap-4 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Order Processing</h1>
        <div className="flex items-center gap-2">
          <CSVExport data={orders} fileName="orders.csv" />

       
        </div>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList>
          <TabsTrigger value="all">All Orders</TabsTrigger>
          <TabsTrigger value="processing">Processing</TabsTrigger>
          <TabsTrigger value="shipped">Shipped</TabsTrigger>
          <TabsTrigger value="delivered">Delivered</TabsTrigger>
        </TabsList>

        {/* All Orders Tab */}
        <TabsContent value="all" className="space-y-4 pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Orders</CardTitle>
              <CardDescription>
                View and manage all customer orders.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Search and filter controls */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 w-full max-w-sm">
                  <div className="relative w-full">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search orders..." className="pl-8" />
                  </div>
                  <Button variant="outline" size="icon">
                    <Filter className="h-4 w-4" />
                  </Button>
                </div>
                <Button variant="ghost" size="sm">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh
                </Button>
              </div>

              {/* Orders table */}
              <OrdersTable orders={orders} />
            </CardContent>
          </Card>
        </TabsContent>

        {/* Processing Orders Tab */}
        <TabsContent value="processing" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Processing Orders</CardTitle>
              <CardDescription>
                Orders that are currently being processed.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Search and filter controls */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 w-full max-w-sm">
                  <div className="relative w-full">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search processing orders..."
                      className="pl-8"
                    />
                  </div>
                  <Button variant="outline" size="icon">
                    <Filter className="h-4 w-4" />
                  </Button>
                </div>
                <Button variant="ghost" size="sm">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh
                </Button>
              </div>

              {/* Processing orders table */}
              <OrdersTable
                orders={orders.filter((order) => order.status === "Processing")}
              />
            </CardContent>
          </Card>
        </TabsContent>

        {/* Shipped Orders Tab */}
        <TabsContent value="shipped" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Shipped Orders</CardTitle>
              <CardDescription>
                Orders that have been shipped but not yet delivered.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Search and filter controls */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 w-full max-w-sm">
                  <div className="relative w-full">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search shipped orders..."
                      className="pl-8"
                    />
                  </div>
                  <Button variant="outline" size="icon">
                    <Filter className="h-4 w-4" />
                  </Button>
                </div>
                <Button variant="ghost" size="sm">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh
                </Button>
              </div>

              {/* Shipped orders table */}
              <OrdersTable
                orders={orders.filter((order) => order.status === "Shipped")}
              />
            </CardContent>
          </Card>
        </TabsContent>

        {/* Delivered Orders Tab */}
        <TabsContent value="delivered" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Delivered Orders</CardTitle>
              <CardDescription>
                Orders that have been successfully delivered.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Search and filter controls */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 w-full max-w-sm">
                  <div className="relative w-full">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search delivered orders..."
                      className="pl-8"
                    />
                  </div>
                  <Button variant="outline" size="icon">
                    <Filter className="h-4 w-4" />
                  </Button>
                </div>
                <Button variant="ghost" size="sm">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh
                </Button>
              </div>

              {/* Delivered orders table */}
              <OrdersTable
                orders={orders.filter((order) => order.status === "Delivered")}
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Orders table component - moved to a separate component for reuse across tabs
function OrdersTable({ orders }) {

  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleUpload = () => {
    if (file) {
      // Parse CSV
      Papa.parse(file, {
        complete: async (result) => {
          // Data is an array of objects representing rows in the CSV
          const data = result.data;

          try {
            // Loop through data and upload to Firestore
            for (const item of data) {
              await addDoc(collection(db, "orders"), {
                id: item.id,
                customer: item.customer,
                date: item.date,
                amount: item.amount, // Remove $ sign and convert to float
                status: item.status,
                items: parseInt(item.items, 10),
                delivery: item.delivery,
              });
            }
            alert("CSV data uploaded successfully!");
          } catch (error) {
            console.error("Error uploading data to Firestore:", error);
            alert("There was an error uploading the data.");
          }
        },
        header: true, // Assuming your CSV file has headers
        skipEmptyLines: true, // Skip empty lines
      });
    }
  };
  
  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Items</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Delivery</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.length > 0 ? (
              orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>{order.customer}</TableCell>
                  <TableCell>{order.date}</TableCell>
                  <TableCell>{order.items}</TableCell>
                  <TableCell>{order.amount}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        order.status === "Delivered"
                          ? "success"
                          : order.status === "Shipped"
                          ? "default"
                          : "outline"
                      }
                    >
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{order.delivery}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>View Details</DropdownMenuItem>
                          <DropdownMenuItem>Edit Order</DropdownMenuItem>
                          <DropdownMenuItem>Generate Invoice</DropdownMenuItem>
                          <DropdownMenuItem>Track Delivery</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive">
                            Cancel Order
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={8} className="h-24 text-center">
                  No orders found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-col items-center justify-center p-6 border rounded-lg shadow-lg bg-white py-10">
        <input
          type="file"
          accept=".csv"
          onChange={handleFileChange}
          className="mb-4 p-2 border border-gray-300 rounded-lg hover:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <Button
          onClick={handleUpload}
          variant="outline"
          size="sm"
          className="bg-blue-500 text-white hover:bg-blue-600 hover:text-white transition duration-200"
        >
          Upload CSV
        </Button>
      </div>
    </>
  );
}
