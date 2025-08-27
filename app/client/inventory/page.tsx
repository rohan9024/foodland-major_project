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
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  AlertCircle,
  ArrowUpDown,
  CheckCircle2,
  Download,
  Filter,
  RefreshCw,
  Search,
  ShoppingCart,
} from "lucide-react";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import Link from "next/link";

// Mock inventory data
const inventoryItems = [
  {
    id: "INV-001",
    name: "Fresh Tomatoes",
    category: "Vegetables",
    available: 120,
    unit: "kg",
    reorderLevel: 50,
    maxStock: 200,
    expiryDate: "2023-07-10",
    supplier: "Fresh Farms Inc.",
    price: 2.5,
    status: "In Stock",
  },
  {
    id: "INV-002",
    name: "Red Potatoes",
    category: "Vegetables",
    available: 200,
    unit: "kg",
    reorderLevel: 100,
    maxStock: 300,
    expiryDate: "2023-08-15",
    supplier: "Valley Produce",
    price: 1.8,
    status: "In Stock",
  },
  {
    id: "INV-003",
    name: "Yellow Onions",
    category: "Vegetables",
    available: 45,
    unit: "kg",
    reorderLevel: 50,
    maxStock: 150,
    expiryDate: "2023-07-20",
    supplier: "Fresh Farms Inc.",
    price: 1.2,
    status: "Low Stock",
  },
  {
    id: "INV-004",
    name: "Organic Milk",
    category: "Dairy",
    available: 85,
    unit: "L",
    reorderLevel: 40,
    maxStock: 100,
    expiryDate: "2023-06-25",
    supplier: "Green Valley Dairy",
    price: 3.2,
    status: "In Stock",
  },
  {
    id: "INV-005",
    name: "Cheddar Cheese",
    category: "Dairy",
    available: 25,
    unit: "kg",
    reorderLevel: 30,
    maxStock: 80,
    expiryDate: "2023-07-05",
    supplier: "Green Valley Dairy",
    price: 5.8,
    status: "Low Stock",
  },
  {
    id: "INV-006",
    name: "Chicken Breast",
    category: "Meat",
    available: 65,
    unit: "kg",
    reorderLevel: 40,
    maxStock: 120,
    expiryDate: "2023-06-20",
    supplier: "Quality Meats",
    price: 8.9,
    status: "In Stock",
  },
  {
    id: "INV-007",
    name: "Ground Beef",
    category: "Meat",
    available: 38,
    unit: "kg",
    reorderLevel: 35,
    maxStock: 100,
    expiryDate: "2023-06-18",
    supplier: "Quality Meats",
    price: 9.5,
    status: "In Stock",
  },
  {
    id: "INV-008",
    name: "White Rice",
    category: "Grains",
    available: 250,
    unit: "kg",
    reorderLevel: 100,
    maxStock: 400,
    expiryDate: "2023-12-31",
    supplier: "Global Grains",
    price: 2.1,
    status: "In Stock",
  },
  {
    id: "INV-009",
    name: "Brown Rice",
    category: "Grains",
    available: 150,
    unit: "kg",
    reorderLevel: 80,
    maxStock: 300,
    expiryDate: "2023-12-15",
    supplier: "Global Grains",
    price: 2.5,
    status: "In Stock",
  },
  {
    id: "INV-010",
    name: "Fresh Apples",
    category: "Fruits",
    available: 18,
    unit: "kg",
    reorderLevel: 35,
    maxStock: 100,
    expiryDate: "2023-06-28",
    supplier: "Orchard Fresh",
    price: 3.4,
    status: "Low Stock",
  },
  {
    id: "INV-011",
    name: "Bananas",
    category: "Fruits",
    available: 40,
    unit: "kg",
    reorderLevel: 35,
    maxStock: 80,
    expiryDate: "2023-06-22",
    supplier: "Tropical Imports",
    price: 1.9,
    status: "In Stock",
  },
  {
    id: "INV-012",
    name: "Pasta",
    category: "Grains",
    available: 120,
    unit: "kg",
    reorderLevel: 60,
    maxStock: 200,
    expiryDate: "2023-10-15",
    supplier: "Italian Imports",
    price: 1.8,
    status: "In Stock",
  },
];

const categories = [
  "All",
  "Vegetables",
  "Fruits",
  "Meat",
  "Dairy",
  "Grains",
  "Beverages",
  "Condiments",
];

export default function InventoryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortField, setSortField] = useState("name");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [selectedItem, setSelectedItem] = useState<
    (typeof inventoryItems)[0] | null
  >(null);
  const [restockDialogOpen, setRestockDialogOpen] = useState(false);
  const [restockQuantity, setRestockQuantity] = useState<number | undefined>(
    undefined
  );
  const [restockNotes, setRestockNotes] = useState("");

  const handleSort = (field: string) => {
    if (field === sortField) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const filteredAndSortedItems = inventoryItems
    .filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        categoryFilter === "All" || item.category === categoryFilter;
      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;
      return matchesSearch && matchesCategory && matchesStatus;
    })
    .sort((a, b) => {
      const aValue = a[sortField as keyof typeof a];
      const bValue = b[sortField as keyof typeof b];

      if (typeof aValue === "string" && typeof bValue === "string") {
        return sortDirection === "asc"
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      } else if (typeof aValue === "number" && typeof bValue === "number") {
        return sortDirection === "asc" ? aValue - bValue : bValue - aValue;
      }

      return 0;
    });

  const handleRestockRequest = () => {
    if (!selectedItem || !restockQuantity) return;

    // In a real app, you would send this request to the server
    toast.success(`Restock request submitted for ${selectedItem.name}`);
    setRestockDialogOpen(false);
    setRestockQuantity(undefined);
    setRestockNotes("");
  };

  const calculateStockPercentage = (item: (typeof inventoryItems)[0]) => {
    return Math.min(Math.round((item.available / item.maxStock) * 100), 100);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const daysUntilExpiry = (dateString: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const expiry = new Date(dateString);
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Inventory</h1>
          <p className="text-muted-foreground">
            View available stock and product information
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button asChild>
            <Link href="/client/place-order">
              <ShoppingCart className="h-4 w-4 mr-2" />
              Place Order
            </Link>
          </Button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search inventory..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((category) => (
              <SelectItem key={category} value={category}>
                {category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Status</SelectItem>
            <SelectItem value="In Stock">In Stock</SelectItem>
            <SelectItem value="Low Stock">Low Stock</SelectItem>
            <SelectItem value="Out of Stock">Out of Stock</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="table" className="space-y-4">
        <TabsList>
          <TabsTrigger value="table">Table View</TabsTrigger>
          <TabsTrigger value="cards">Card View</TabsTrigger>
          <TabsTrigger value="low">Low Stock Items</TabsTrigger>
        </TabsList>
        <TabsContent value="table">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead
                      onClick={() => handleSort("name")}
                      className="cursor-pointer"
                    >
                      Product
                      {sortField === "name" && (
                        <ArrowUpDown className="ml-2 h-4 w-4 inline" />
                      )}
                    </TableHead>
                    <TableHead
                      onClick={() => handleSort("category")}
                      className="cursor-pointer"
                    >
                      Category
                      {sortField === "category" && (
                        <ArrowUpDown className="ml-2 h-4 w-4 inline" />
                      )}
                    </TableHead>
                    <TableHead
                      onClick={() => handleSort("available")}
                      className="cursor-pointer"
                    >
                      Available
                      {sortField === "available" && (
                        <ArrowUpDown className="ml-2 h-4 w-4 inline" />
                      )}
                    </TableHead>
                    <TableHead
                      onClick={() => handleSort("expiryDate")}
                      className="cursor-pointer"
                    >
                      Expiry Date
                      {sortField === "expiryDate" && (
                        <ArrowUpDown className="ml-2 h-4 w-4 inline" />
                      )}
                    </TableHead>
                    <TableHead
                      onClick={() => handleSort("status")}
                      className="cursor-pointer"
                    >
                      Status
                      {sortField === "status" && (
                        <ArrowUpDown className="ml-2 h-4 w-4 inline" />
                      )}
                    </TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAndSortedItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell>{item.category}</TableCell>
                      <TableCell>
                        {item.available} {item.unit}
                        <div className="w-24 h-2 bg-muted rounded-full mt-1 overflow-hidden">
                          <div
                            className={`h-full ${
                              calculateStockPercentage(item) < 30
                                ? "bg-destructive"
                                : calculateStockPercentage(item) < 60
                                ? "bg-amber-500"
                                : "bg-emerald-500"
                            }`}
                            style={{
                              width: `${calculateStockPercentage(item)}%`,
                            }}
                          ></div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span>{formatDate(item.expiryDate)}</span>
                          {daysUntilExpiry(item.expiryDate) <= 14 && (
                            <span className="text-xs text-destructive font-medium">
                              {daysUntilExpiry(item.expiryDate)} days left
                            </span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            item.status === "In Stock"
                              ? "bg-emerald-500/10 text-emerald-600 border-emerald-300"
                              : item.status === "Low Stock"
                              ? "bg-amber-500/10 text-amber-600 border-amber-300"
                              : "bg-rose-500/10 text-rose-600 border-rose-300"
                          }
                        >
                          {item.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setSelectedItem(item);
                            setRestockDialogOpen(true);
                            setRestockQuantity(item.maxStock - item.available);
                          }}
                        >
                          Restock
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
            <CardFooter className="flex items-center justify-between border-t p-4">
              <div className="text-sm text-muted-foreground">
                Showing {filteredAndSortedItems.length} of{" "}
                {inventoryItems.length} items
              </div>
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
                    <PaginationNext href="#" />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="cards">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredAndSortedItems.map((item) => (
              <Card key={item.id}>
                <CardHeader className="pb-2">
                  <div className="flex justify-between">
                    <CardTitle className="text-base">{item.name}</CardTitle>
                    <Badge
                      variant="outline"
                      className={
                        item.status === "In Stock"
                          ? "bg-emerald-500/10 text-emerald-600 border-emerald-300"
                          : item.status === "Low Stock"
                          ? "bg-amber-500/10 text-amber-600 border-amber-300"
                          : "bg-rose-500/10 text-rose-600 border-rose-300"
                      }
                    >
                      {item.status}
                    </Badge>
                  </div>
                  <CardDescription>{item.category}</CardDescription>
                </CardHeader>
                <CardContent className="pb-2">
                  <div className="space-y-2">
                    <div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          Available:
                        </span>
                        <span className="font-medium">
                          {item.available} {item.unit}
                        </span>
                      </div>
                      <Progress
                        value={calculateStockPercentage(item)}
                        className="h-2 mt-1"
                      />
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Supplier:</span>
                      <span>{item.supplier}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Price:</span>
                      <span>
                        ${item.price.toFixed(2)} / {item.unit}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Expires:</span>
                      <span
                        className={
                          daysUntilExpiry(item.expiryDate) <= 14
                            ? "text-destructive font-medium"
                            : ""
                        }
                      >
                        {formatDate(item.expiryDate)}
                      </span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="w-full"
                    onClick={() => {
                      setSelectedItem(item);
                      setRestockDialogOpen(true);
                      setRestockQuantity(item.maxStock - item.available);
                    }}
                  >
                    Request Restock
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="low">
          <Card>
            <CardHeader>
              <CardTitle>Low Stock Items</CardTitle>
              <CardDescription>Items that require attention</CardDescription>
            </CardHeader>
            <CardContent>
              {filteredAndSortedItems.filter(
                (item) => item.status === "Low Stock"
              ).length === 0 ? (
                <div className="text-center py-6">
                  <div className="bg-primary/10 h-12 w-12 rounded-full flex items-center justify-center mx-auto mb-3">
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-medium">All Good!</h3>
                  <p className="text-muted-foreground text-sm mt-1">
                    No items are currently low on stock
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredAndSortedItems
                    .filter((item) => item.status === "Low Stock")
                    .map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between p-3 border rounded-lg"
                      >
                        <div>
                          <h4 className="font-medium">{item.name}</h4>
                          <div className="flex text-sm text-muted-foreground gap-3 mt-1">
                            <span>
                              {item.available} {item.unit} available
                            </span>
                            <span>•</span>
                            <span>
                              Min: {item.reorderLevel} {item.unit}
                            </span>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => {
                            setSelectedItem(item);
                            setRestockDialogOpen(true);
                            setRestockQuantity(item.maxStock - item.available);
                          }}
                        >
                          Restock
                        </Button>
                      </div>
                    ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={restockDialogOpen} onOpenChange={setRestockDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Request Restock</DialogTitle>
            <DialogDescription>
              Submit a request to restock this item
            </DialogDescription>
          </DialogHeader>
          {selectedItem && (
            <div className="space-y-4 py-2">
              <div className="flex items-center justify-between">
                <h3 className="font-medium">{selectedItem.name}</h3>
                <Badge
                  variant="outline"
                  className={
                    selectedItem.status === "In Stock"
                      ? "bg-emerald-500/10 text-emerald-600 border-emerald-300"
                      : selectedItem.status === "Low Stock"
                      ? "bg-amber-500/10 text-amber-600 border-amber-300"
                      : "bg-rose-500/10 text-rose-600 border-rose-300"
                  }
                >
                  {selectedItem.status}
                </Badge>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Current Stock</label>
                  <p className="mt-1">
                    {selectedItem.available} {selectedItem.unit}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium">Maximum Stock</label>
                  <p className="mt-1">
                    {selectedItem.maxStock} {selectedItem.unit}
                  </p>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">Supplier</label>
                <p className="mt-1">{selectedItem.supplier}</p>
              </div>
              <div>
                <label htmlFor="quantity" className="text-sm font-medium">
                  Request Quantity
                </label>
                <Input
                  id="quantity"
                  type="number"
                  value={restockQuantity}
                  onChange={(e) =>
                    setRestockQuantity(parseInt(e.target.value) || 0)
                  }
                  className="mt-1"
                  min={1}
                />
              </div>
              <div>
                <label htmlFor="notes" className="text-sm font-medium">
                  Additional Notes
                </label>
                <Textarea
                  id="notes"
                  placeholder="Any special requirements or instructions"
                  className="mt-1"
                  value={restockNotes}
                  onChange={(e) => setRestockNotes(e.target.value)}
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setRestockDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleRestockRequest}>Submit Request</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
