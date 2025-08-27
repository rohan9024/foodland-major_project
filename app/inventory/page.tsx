"use client";
import { useEffect, useState } from "react";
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
  Filter,
  MoreVertical,
  Plus,
  RefreshCw,
  Search,
  Package,
  AlertTriangle,
  Clock,
  IndianRupee,
} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import {
  InventoryItemForm,
  InventoryItemFormValues,
} from "./components/inventory-form";
import CSVExport from "../../CSVExport";
import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  query,
  onSnapshot
} from "firebase/firestore";
import { db } from "../../firebase";
import Papa from "papaparse";

// Define the structure for stock movement logs
type StockMovementType = "add" | "remove" | "adjust" | "reorder";
interface StockMovement {
  id: string;
  itemId: string;
  itemName: string;
  type: StockMovementType;
  quantity: number;
  previousStock: number;
  newStock: number;
  timestamp: string;
  user: string;
  notes?: string;
}

// Define the inventory item interface
interface InventoryItem {
  id: string;
  name: string;
  category: string;
  stock: number;
  minStock: number;
  maxStock: number;
  unit: string;
  lastUpdated: string;
  status: string;
  expirationDate: string;
  supplier: string;
  cost: number;
}

export default function InventoryPage() {
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch inventory data from Firestore
  useEffect(() => {
    const q = query(collection(db, "inventory"));
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const fetchedItems: InventoryItem[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        fetchedItems.push({
          id: doc.id,
          name: data.name || "",
          category: data.category || "",
          stock: data.stock || 0,
          minStock: data.minStock || 0,
          maxStock: data.maxStock || 0,
          unit: data.unit || "units",
          lastUpdated: data.lastUpdated || new Date().toISOString().split("T")[0],
          status: data.status || "In Stock",
          expirationDate: data.expirationDate || "",
          supplier: data.supplier || "",
          cost: data.cost || 0,
        });
      });
      setInventory(fetchedItems);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching inventory:", error);
      setLoading(false);
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);

  const [searchQuery, setSearchQuery] = useState("");
  const [stockMovements, setStockMovements] = useState<StockMovement[]>([]);
  const [showMovementLog, setShowMovementLog] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState<InventoryItem | null>(null);

  // Add pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Add filter states
  const [categoryFilter, setCategoryFilter] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [supplierFilter, setSupplierFilter] = useState<string>("");
  const [expiringFilter, setExpiringFilter] = useState<boolean>(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Get unique categories and suppliers for filters
  const categories = Array.from(
    new Set(inventory.map((item) => item.category))
  );
  const suppliers = Array.from(
    new Set(inventory.map((item) => item.supplier))
  );

  // Calculate expiration status for items
  const today = new Date();
  const sevenDaysLater = new Date();
  sevenDaysLater.setDate(today.getDate() + 7);

  // Enhanced filter function
  const filteredItems = inventory.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.supplier.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = categoryFilter
      ? item.category === categoryFilter
      : true;

    const matchesStatus = statusFilter ? item.status === statusFilter : true;

    const matchesSupplier = supplierFilter
      ? item.supplier === supplierFilter
      : true;

    const itemExpDate = new Date(item.expirationDate);
    const isExpiringSoon = expiringFilter
      ? itemExpDate <= sevenDaysLater && itemExpDate >= today
      : true;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesStatus &&
      matchesSupplier &&
      isExpiringSoon
    );
  });

  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleUpload = async () => {
    if (file) {
      Papa.parse(file, {
        complete: async (result) => {
          const data = result.data;
          try {
            for (const item of data) {
              if (
                !item.name ||
                isNaN(item.stock) ||
                isNaN(item.minStock) ||
                isNaN(item.maxStock)
              ) {
                throw new Error("Invalid CSV data format");
              }

              const newItem = {
                name: item.name,
                category: item.category || "Uncategorized",
                stock: parseInt(item.stock, 10),
                minStock: parseInt(item.minStock, 10),
                maxStock: parseInt(item.maxStock, 10),
                unit: item.unit || "units",
                lastUpdated: new Date().toISOString().split("T")[0],
                status: parseInt(item.stock, 10) < parseInt(item.minStock, 10) ? "Low Stock" : "In Stock",
                expirationDate: item.expirationDate || new Date().toISOString().split("T")[0],
                supplier: item.supplier || "Unknown Supplier",
                cost: parseFloat(item.cost) || 0,
              };

              await addDoc(collection(db, "inventory"), newItem);
            }
            alert("CSV data uploaded successfully!");
            setFile(null);
          } catch (error) {
            console.error("Error uploading data to Firestore:", error);
            alert("There was an error uploading the data: " + error.message);
          }
        },
        header: true,
        skipEmptyLines: true,
      });
    }
  };

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredItems.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);

  const paginate = (pageNumber) => {
    if (pageNumber > 0 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  // Function to update stock levels
  const updateStock = async (
    itemId: string,
    newQuantity: number,
    type: StockMovementType,
    notes: string
  ) => {
    try {
      // Find the item in the current inventory
      const item = inventory.find(item => item.id === itemId);
      
      if (!item) {
        console.error("Item not found");
        return;
      }
      
      const previousStock = item.stock;
      const newStock = type === "remove" 
        ? Math.max(0, item.stock - newQuantity) 
        : type === "add" 
        ? item.stock + newQuantity 
        : newQuantity;
        
      const status = newStock < item.minStock ? "Low Stock" : "In Stock";
      
      // Update the document in Firestore
      const itemRef = doc(db, "inventory", itemId);
      await updateDoc(itemRef, {
        stock: newStock,
        status,
        lastUpdated: new Date().toISOString().split("T")[0]
      });
      
      // Create a stock movement record
      const movement: StockMovement = {
        id: `MOV-${Date.now()}`,
        itemId,
        itemName: item.name,
        type,
        quantity: newQuantity,
        previousStock,
        newStock,
        timestamp: new Date().toISOString(),
        user: "Current User",
        notes
      };
      
      // Add to local state for UI
      setStockMovements(prev => [movement, ...prev]);
      
      // You could also store movements in Firestore if needed
      // await addDoc(collection(db, "stockMovements"), movement);
    } catch (error) {
      console.error("Error updating stock:", error);
    }
  };

  // Function to handle adding a new item
  const handleAddItem = async (values: InventoryItemFormValues) => {
    try {
      const newItem = {
        name: values.name,
        category: values.category,
        stock: values.stock,
        minStock: values.minStock,
        maxStock: values.maxStock,
        unit: values.unit,
        lastUpdated: new Date().toISOString().split("T")[0],
        status: values.stock < values.minStock ? "Low Stock" : "In Stock",
        expirationDate: values.expirationDate || new Date().toISOString().split("T")[0],
        supplier: values.supplier || "Unknown Supplier",
        cost: values.cost || 0,
      };
      
      // Add to Firestore
      const docRef = await addDoc(collection(db, "inventory"), newItem);
      
      // Create stock movement record
      const movement: StockMovement = {
        id: `MOV-${Date.now()}`,
        itemId: docRef.id,
        itemName: newItem.name,
        type: "add",
        quantity: values.stock,
        previousStock: 0,
        newStock: values.stock,
        timestamp: new Date().toISOString(),
        user: "Current User",
        notes: "New item added to inventory"
      };
      
      setStockMovements(prev => [movement, ...prev]);
      setIsFormOpen(false);
    } catch (error) {
      console.error("Error adding inventory item:", error);
    }
  };

  // Function to handle editing an item
  const handleSubmit = async (values: InventoryItemFormValues) => {
    try {
      if (currentItem) {
        // Track if stock has changed for movement log
        const stockChanged = currentItem.stock !== values.stock;
        const previousStock = currentItem.stock;
        
        // Create updated item object
        const updatedItem = {
          name: values.name,
          category: values.category,
          stock: values.stock,
          minStock: values.minStock,
          maxStock: values.maxStock,
          unit: values.unit,
          expirationDate: values.expirationDate || currentItem.expirationDate,
          supplier: values.supplier || currentItem.supplier,
          cost: values.cost || currentItem.cost,
          lastUpdated: new Date().toISOString().split("T")[0],
          status: values.stock < values.minStock ? "Low Stock" : "In Stock",
        };

        // Update in Firestore
        const itemRef = doc(db, "inventory", currentItem.id);
        await updateDoc(itemRef, updatedItem);

        // Create movement record if stock changed
        if (stockChanged) {
          const movement: StockMovement = {
            id: `MOV-${Date.now()}`,
            itemId: currentItem.id,
            itemName: values.name,
            type: "adjust",
            quantity: Math.abs(values.stock - previousStock),
            previousStock,
            newStock: values.stock,
            timestamp: new Date().toISOString(),
            user: "Current User",
            notes: "Stock adjusted during item edit"
          };
          setStockMovements(prev => [movement, ...prev]);
        }
      } else {
        // Handle as new item
        await handleAddItem(values);
      }
      setIsFormOpen(false);
      setCurrentItem(null);
    } catch (error) {
      console.error("Error saving inventory item:", error);
    }
  };

  // Function to handle deleting an item
  const handleDeleteItem = async (itemId: string, itemName: string, itemStock: number) => {
    try {
      if (confirm(`Are you sure you want to delete ${itemName}?`)) {
        // Delete from Firestore
        await deleteDoc(doc(db, "inventory", itemId));
        
        // Create movement record
        const movement: StockMovement = {
          id: `MOV-${Date.now()}`,
          itemId,
          itemName,
          type: "remove",
          quantity: itemStock,
          previousStock: itemStock,
          newStock: 0,
          timestamp: new Date().toISOString(),
          user: "Current User",
          notes: "Item deleted from inventory"
        };
        setStockMovements(prev => [movement, ...prev]);
      }
    } catch (error) {
      console.error("Error deleting item:", error);
    }
  };

  // Calculate total inventory value
  const totalInventoryValue = inventory
    .reduce((sum, item) => sum + item.stock * item.cost, 0)
    .toFixed(2);

  return (
    <div className="flex flex-col gap-4 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Inventory Management</h1>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowMovementLog(!showMovementLog)}
          >
            {showMovementLog ? "Hide Log" : "View Stock Log"}
          </Button>
          <CSVExport data={inventory} fileName="inventory.csv" />
          <Button
            size="sm"
            onClick={() => {
              setCurrentItem(null);
              setIsFormOpen(true);
            }}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Item
          </Button>
        </div>
      </div>

      {/* Inventory Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <Package className="h-4 w-4 mr-2" />
              Total Items
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inventory.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <AlertTriangle className="h-4 w-4 mr-2 text-amber-500" />
              Low Stock Items
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-500">
              {
                inventory.filter((item) => item.status === "Low Stock")
                  .length
              }
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <Clock className="h-4 w-4 mr-2 text-red-500" />
              Expiring Soon
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-500">
              {
                inventory.filter((item) => {
                  const expDate = new Date(item.expirationDate);
                  return expDate <= sevenDaysLater && expDate >= today;
                }).length
              }
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <IndianRupee className="h-4 w-4 mr-2" />
              Inventory Value
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ₹
              {new Intl.NumberFormat("en-IN").format(
                parseFloat(totalInventoryValue)
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Low Stock Alerts */}
      {inventory.filter((item) => item.status === "Low Stock").length > 0 && (
        <Card className="bg-amber-50 border-amber-200">
          <CardHeader className="py-3">
            <CardTitle className="text-amber-800 flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 mr-2"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              Low Stock Alerts
            </CardTitle>
            <CardDescription className="text-amber-700">
              {
                inventory.filter((item) => item.status === "Low Stock")
                  .length
              }{" "}
              items are below their minimum stock level.
            </CardDescription>
          </CardHeader>
        </Card>
      )}

      {/* Stock Movement Log */}
      {showMovementLog && (
        <Card>
          <CardHeader>
            <CardTitle>Stock Movement Log</CardTitle>
            <CardDescription>
              History of all stock changes and movements
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Item</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Before</TableHead>
                    <TableHead>After</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Notes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {stockMovements.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={8}
                        className="text-center text-muted-foreground py-6"
                      >
                        No stock movements recorded yet.
                      </TableCell>
                    </TableRow>
                  ) : (
                    stockMovements.map((movement) => (
                      <TableRow key={movement.id}>
                        <TableCell>
                          {new Date(movement.timestamp).toLocaleString()}
                        </TableCell>
                        <TableCell>{movement.itemName}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              movement.type === "add"
                                ? "success"
                                : movement.type === "remove"
                                ? "destructive"
                                : "outline"
                            }
                          >
                            {movement.type.charAt(0).toUpperCase() +
                              movement.type.slice(1)}
                          </Badge>
                        </TableCell>
                        <TableCell>{movement.quantity}</TableCell>
                        <TableCell>{movement.previousStock}</TableCell>
                        <TableCell>{movement.newStock}</TableCell>
                        <TableCell>{movement.user}</TableCell>
                        <TableCell className="max-w-xs truncate">
                          {movement.notes || "-"}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Inventory Items</CardTitle>
          <CardDescription>
            Manage your inventory items, track stock levels, and set up reorder
            alerts.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-4 gap-4">
            <div className="flex items-center gap-2 w-full md:max-w-sm">
              <div className="relative w-full">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search items..."
                  className="pl-8"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button
                variant={isFilterOpen ? "default" : "outline"}
                size="icon"
                onClick={() => setIsFilterOpen(!isFilterOpen)}
              >
                <Filter className="h-4 w-4" />
              </Button>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSearchQuery("");
                setCategoryFilter("");
                setStatusFilter("");
                setSupplierFilter("");
                setExpiringFilter(false);
              }}
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Reset Filters
            </Button>
          </div>

          {/* Advanced Filters */}
          {isFilterOpen && (
            <div className="mb-6 p-4 border rounded-md bg-muted/20">
              <h3 className="text-sm font-medium mb-3">Advanced Filters</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="text-sm font-medium block mb-1">
                    Category
                  </label>
                  <select
                    className="w-full border rounded-md p-2 text-sm"
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                  >
                    <option value="">All Categories</option>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium block mb-1">
                    Status
                  </label>
                  <select
                    className="w-full border rounded-md p-2 text-sm"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                  >
                    <option value="">All Statuses</option>
                    <option value="In Stock">In Stock</option>
                    <option value="Low Stock">Low Stock</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium block mb-1">
                    Supplier
                  </label>
                  <select
                    className="w-full border rounded-md p-2 text-sm"
                    value={supplierFilter}
                    onChange={(e) => setSupplierFilter(e.target.value)}
                  >
                    <option value="">All Suppliers</option>
                    {suppliers.map((supplier) => (
                      <option key={supplier} value={supplier}>
                        {supplier}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex items-end">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={expiringFilter}
                      onChange={(e) => setExpiringFilter(e.target.checked)}
                      className="rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <span className="text-sm">Expiring Soon (7 days)</span>
                  </label>
                </div>
              </div>
            </div>
          )}

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Stock Level</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Expiration</TableHead>
                  <TableHead>Supplier</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {currentItems.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={7}
                      className="text-center py-10 text-muted-foreground"
                    >
                      No items found.
                    </TableCell>
                  </TableRow>
                ) : (
                  currentItems.map((item) => {
                    const expDate = new Date(item.expirationDate);
                    const isExpired = expDate < today;
                    const isExpiringSoon =
                      expDate <= sevenDaysLater && expDate >= today;
                    return (
                      <TableRow key={item.id}>
                        <TableCell className="font-medium">
                          <div>{item.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {item.id}
                          </div>
                        </TableCell>
                        <TableCell>{item.category}</TableCell>
                        <TableCell>
                          <div className="flex flex-col gap-1">
                            <div className="flex justify-between text-sm">
                              <span>
                                {item.stock} {item.unit}
                              </span>
                              <span className="text-muted-foreground">
                                {item.stock}/{item.maxStock}
                              </span>
                            </div>
                            <Progress
                              value={(item.stock / item.maxStock) * 100}
                              className="h-2"
                              indicatorClassName={
                                item.stock < item.minStock
                                  ? "bg-destructive"
                                  : item.stock < item.minStock * 1.5
                                  ? "bg-amber-500"
                                  : undefined
                              }
                            />
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              item.status === "Low Stock"
                                ? "destructive"
                                : "success"
                            }
                          >
                            {item.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            <span>{item.expirationDate}</span>
                            {isExpired && (
                              <Badge variant="destructive" className="ml-2">
                                Expired
                              </Badge>
                            )}
                            {isExpiringSoon && !isExpired && (
                              <Badge
                                variant="outline"
                                className="ml-2 border-amber-500 text-amber-500"
                              >
                                Soon
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>{item.supplier}</TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>Actions</DropdownMenuLabel>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                onClick={() => {
                                  setCurrentItem(item);
                                  setIsFormOpen(true);
                                }}
                              >
                                Edit Item
                              </DropdownMenuItem>
                              <DropdownMenuItem>View History</DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                onClick={() => {
                                  const quantity = prompt(
                                    "Enter quantity to add:"
                                  );
                                  if (quantity && !isNaN(Number(quantity))) {
                                    updateStock(
                                      item.id,
                                      Number(quantity),
                                      "add",
                                      "Regular stock addition"
                                    );
                                  }
                                }}
                              >
                                Add Stock
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => {
                                  const quantity = prompt(
                                    "Enter quantity to remove:"
                                  );
                                  if (quantity && !isNaN(Number(quantity))) {
                                    updateStock(
                                      item.id,
                                      Number(quantity),
                                      "remove",
                                      "Regular stock removal"
                                    );
                                  }
                                }}
                              >
                                Remove Stock
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => {
                                  alert(`Reordering ${item.name}`);
                                  updateStock(
                                    item.id,
                                    item.minStock - item.stock + 10,
                                    "add",
                                    "Automatic restock order"
                                  );
                                }}
                              >
                                Reorder
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                className="text-destructive"
                                onClick={() => handleDeleteItem(item.id, item.name, item.stock)}
                              >
                                Delete Item
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    );
                  })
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

          {/* Pagination controls */}
          <div className="flex items-center justify-between mt-4">
            <div className="text-sm text-muted-foreground">
              Showing {indexOfFirstItem + 1} to{" "}
              {Math.min(indexOfLastItem, filteredItems.length)} of{" "}
              {filteredItems.length} items
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => paginate(1)}
                disabled={currentPage === 1}
              >
                First
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => paginate(currentPage - 1)}
                disabled={currentPage === 1}
              >
                Previous
              </Button>
              <div className="flex items-center space-x-1">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum = currentPage;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (currentPage <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }
                  return (
                    <Button
                      key={pageNum}
                      variant={currentPage === pageNum ? "default" : "outline"}
                      size="sm"
                      onClick={() => paginate(pageNum)}
                      className="w-9"
                    >
                      {pageNum}
                    </Button>
                  );
                })}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => paginate(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Next
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => paginate(totalPages)}
                disabled={currentPage === totalPages}
              >
                Last
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Add/Edit Item Form */}
      <InventoryItemForm
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        onSubmit={handleSubmit}
        initialValues={currentItem || undefined}
        title={currentItem ? "Edit Inventory Item" : "Add New Inventory Item"}
        description={
          currentItem
            ? "Make changes to the inventory item"
            : "Add a new item to your inventory"
        }
      />
    </div>
  );
}