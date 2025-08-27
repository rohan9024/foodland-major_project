"use client";

import { useState, useEffect, useRef } from "react";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Calculator,
  Check,
  ChevronRight,
  FileUp,
  Filter,
  Minus,
  Plus,
  RefreshCcw,
  Search,
  ShoppingCart,
  X,
} from "lucide-react";
import { toast } from "sonner";
import Script from "next/script";
import { addDoc, collection } from "firebase/firestore";
import { db } from "@/firebase";

// Mock product data with reliable food images
const products = [
  {
    id: "prod-001",
    name: "Fresh Tomatoes",
    category: "Vegetables",
    price: 120.5,
    unit: "kg",
    stock: 120,
    image:
      "https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=800",
    tags: ["organic", "fresh"],
  },
  {
    id: "prod-002",
    name: "Red Potatoes",
    category: "Vegetables",
    price: 75.8,
    unit: "kg",
    stock: 200,
    image:
      "https://images.pexels.com/photos/144248/potatoes-vegetables-erdfrucht-bio-144248.jpeg?auto=compress&cs=tinysrgb&w=800",
    tags: ["fresh"],
  },
  {
    id: "prod-003",
    name: "Yellow Onions",
    category: "Vegetables",
    price: 60.2,
    unit: "kg",
    stock: 150,
    image:
      "https://images.pexels.com/photos/4197438/pexels-photo-4197438.jpeg?auto=compress&cs=tinysrgb&w=800",
    tags: ["fresh"],
  },
  {
    id: "prod-004",
    name: "Chicken Breast",
    category: "Meat",
    price: 350.9,
    unit: "kg",
    stock: 50,
    image:
      "https://images.pexels.com/photos/616354/pexels-photo-616354.jpeg?auto=compress&cs=tinysrgb&w=800",
    tags: ["fresh", "protein"],
  },
  {
    id: "prod-006",
    name: "Organic Milk",
    category: "Dairy",
    price: 120.2,
    unit: "L",
    stock: 80,
    image:
      "https://images.pexels.com/photos/725998/pexels-photo-725998.jpeg?auto=compress&cs=tinysrgb&w=800",
    tags: ["organic", "dairy"],
  },
  {
    id: "prod-007",
    name: "Cheddar Cheese",
    category: "Dairy",
    price: 280.8,
    unit: "kg",
    stock: 65,
    image:
      "https://images.pexels.com/photos/821365/pexels-photo-821365.jpeg?auto=compress&cs=tinysrgb&w=800",
    tags: ["dairy"],
  },
  {
    id: "prod-008",
    name: "White Rice",
    category: "Grains",
    price: 90.1,
    unit: "kg",
    stock: 200,
    image:
      "https://images.pexels.com/photos/7438937/pexels-photo-7438937.jpeg?auto=compress&cs=tinysrgb&w=800",
    tags: ["grains", "staple"],
  },
  {
    id: "prod-009",
    name: "Brown Rice",
    category: "Grains",
    price: 110.5,
    unit: "kg",
    stock: 150,
    image:
      "https://images.pexels.com/photos/4110251/pexels-photo-4110251.jpeg?auto=compress&cs=tinysrgb&w=800",
    tags: ["grains", "organic", "staple"],
  },
  {
    id: "prod-010",
    name: "Pasta",
    category: "Grains",
    price: 85.8,
    unit: "kg",
    stock: 180,
    image:
      "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=800",
    tags: ["grains", "staple"],
  },
  {
    id: "prod-011",
    name: "Fresh Apples",
    category: "Fruits",
    price: 150.4,
    unit: "kg",
    stock: 100,
    image:
      "https://images.pexels.com/photos/1510392/pexels-photo-1510392.jpeg?auto=compress&cs=tinysrgb&w=800",
    tags: ["fresh", "organic"],
  },
  {
    id: "prod-012",
    name: "Bananas",
    category: "Fruits",
    price: 80.9,
    unit: "kg",
    stock: 120,
    image:
      "https://images.pexels.com/photos/1093038/pexels-photo-1093038.jpeg?auto=compress&cs=tinysrgb&w=800",
    tags: ["fresh"],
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

type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  unit: string;
};

export default function PlaceOrderPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [bulkOrderOpen, setBulkOrderOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");
  const [paypalLoaded, setPaypalLoaded] = useState(false);
  const [exchangeRate, setExchangeRate] = useState(0.012); // Default USD conversion rate
  const paypalButtonRef = useRef<HTMLDivElement>(null);

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (product: (typeof products)[0]) => {
    setCart((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);
      if (existingItem) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            unit: product.unit,
          },
        ];
      }
    });
    toast.success(`Added ${product.name} to cart`);
  };

  const updateCartItemQuantity = (id: string, quantity: number) => {
    if (quantity === 0) {
      setCart((prev) => prev.filter((item) => item.id !== id));
    } else {
      setCart((prev) =>
        prev.map((item) => (item.id === id ? { ...item, quantity } : item))
      );
    }
  };

  const clearCart = () => {
    setCart([]);
    toast.info("Cart cleared");
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  // Calculate price in USD for PayPal
  const calculatePriceInUSD = (priceInLocal: number) => {
    return (priceInLocal * exchangeRate).toFixed(2);
  };

  const formatDate = () => {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, "0");
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const year = now.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const formatDate2 = (daysToAdd = 0) => {
    const date = new Date();
    date.setDate(date.getDate() + daysToAdd); // Add days (0 = today, 3 = delivery in 3 days)
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };


  
  const saveOrderToFirestore = async () => {
    const dateString = formatDate();

    const deliveryDate = formatDate2(3);    // delivery 3 days later

  
    try {
      const promises = cart.map(async (item) => {
        const orderItem = {
          id: crypto.randomUUID(), // unique ID for this item/order
          customer: "Starbucks", // replace with real customer if needed
          date: dateString,
          amount: item.price * item.quantity,
          status: "Processing",
          items: cart.length,
          item: {
            id: item.id,
            name: item.name,
            quantity: item.quantity,
            price: item.price,
            unit: item.unit,
          },
          delivery: deliveryDate
        };
  
        await addDoc(collection(db, "orders"), orderItem);
      });
  
      await Promise.all(promises);
      clearCart();
      toast.success("All items placed as individual orders!");
    } catch (error) {
      console.error("❌ Error saving orders:", error);
      toast.error("Failed to save one or more items.");
    }
  };


  // Fetch exchange rate on component mount
  useEffect(() => {
    const fetchExchangeRate = async () => {
      try {
        const response = await fetch(
          "https://v6.exchangerate-api.com/v6/528c55fc12a14b60b18dc69c/latest/USD"
        );
        const data = await response.json();
        if (data.result === "success") {
          // Assuming local currency is USD for simplicity
          setExchangeRate(1 / data.conversion_rates.USD);
        }
      } catch (error) {
        console.error("Error fetching exchange rate:", error);
      }
    };

    fetchExchangeRate();
  }, []);

  // Initialize PayPal button when needed
  useEffect(() => {
    if (checkoutStep === 2 && paypalLoaded && paypalButtonRef.current) {
      const renderPayPalButton = () => {
        // Clear existing content
        if (paypalButtonRef.current) {
          paypalButtonRef.current.innerHTML = "";
        }

        // @ts-ignore - PayPal is loaded via script
        window.paypal
          .Buttons({
            createOrder: (data: any, actions: any) => {
              return actions.order.create({
                purchase_units: [
                  {
                    amount: {
                      currency_code: "USD",
                      value: calculatePriceInUSD(calculateTotal()),
                    },
                  },
                ],
              });
            },
            onApprove: (data: any, actions: any) => {
              return actions.order.capture().then((details: any) => {
                // Payment successful
                const newOrderNumber = `ORD-${Math.floor(
                  Math.random() * 10000
                )}`;
                setOrderNumber(newOrderNumber);
                setOrderPlaced(true);
                saveOrderToFirestore()

                // Reset cart and checkout process
                setTimeout(() => {
                  setCart([]);
                  setCheckoutStep(1);
                  setOrderPlaced(false);
                }, 5000);
              });
            },
            onError: (err: any) => {
              console.error("PayPal error:", err);
              toast.error("Payment failed. Please try again.");
            },
          })
          .render(paypalButtonRef.current);
      };

      renderPayPalButton();
    }
  }, [checkoutStep, paypalLoaded, calculateTotal]);

  const handlePlaceOrder = () => {
    if (cart.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    // Go to payment step
    setCheckoutStep(2);
  };

  const handleBulkUpload = () => {
    // In a real app, you would process the CSV/Excel file
    toast.success("Bulk order processed successfully!");
    setBulkOrderOpen(false);
  };



  

  return (
    <div className="flex flex-col gap-6">
      {/* PayPal SDK Script */}
      <Script
        src="https://www.paypal.com/sdk/js?client-id=AQxSzYUtU9zn85Vj9rDwuT_rk2n-uAH_GVJFkokuoAmsitDwGsSrlR0YTdlJ5bXg3DmK6P8A9VTZNS6d&currency=USD"
        strategy="lazyOnload"
        onLoad={() => setPaypalLoaded(true)}
      />

      {orderPlaced ? (
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center mb-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="text-green-600 w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-green-800 mb-2">
            Order Successfully Placed!
          </h2>
          <p className="text-green-700 mb-4">
            Your order #{orderNumber} has been placed successfully.
          </p>
          <p className="text-gray-600">
            You will receive confirmation and tracking details shortly.
          </p>
        </div>
      ) : (
        <>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Place Order</h1>
              <p className="text-muted-foreground">
                Browse our catalog and add items to your cart
              </p>
            </div>
            <div className="flex gap-2">
              <Dialog open={bulkOrderOpen} onOpenChange={setBulkOrderOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline">
                    <FileUp className="h-4 w-4 mr-2" />
                    Bulk Upload
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Bulk Order Upload</DialogTitle>
                    <DialogDescription>
                      Upload a CSV or Excel file with your order details
                    </DialogDescription>
                  </DialogHeader>
                  <div className="py-4">
                    <div className="border-2 border-dashed rounded-lg p-6 text-center">
                      <FileUp className="h-8 w-8 mx-auto text-muted-foreground" />
                      <p className="mt-2 text-sm text-muted-foreground">
                        Drag and drop your file here, or click to browse
                      </p>
                      <Input
                        type="file"
                        className="mt-4"
                        accept=".csv,.xlsx,.xls"
                      />
                    </div>
                    <p className="mt-2 text-xs text-muted-foreground">
                      Supported formats: CSV, Excel (.xlsx, .xls)
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-2"
                      asChild
                    >
                      <a href="#">Download template</a>
                    </Button>
                  </div>
                  <DialogFooter>
                    <Button
                      variant="outline"
                      onClick={() => setBulkOrderOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button onClick={handleBulkUpload}>
                      Upload and Process
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <Sheet>
                <SheetTrigger asChild>
                  <Button>
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Cart ({cart.length})
                  </Button>
                </SheetTrigger>
                <SheetContent className="w-full sm:max-w-md">
                  <SheetHeader>
                    <SheetTitle>Your Cart</SheetTitle>
                    <SheetDescription>
                      Review your items before placing your order
                    </SheetDescription>
                  </SheetHeader>
                  <div className="py-4 space-y-4">
                    {cart.length === 0 ? (
                      <div className="text-center py-6">
                        <ShoppingCart className="h-10 w-10 mx-auto text-muted-foreground" />
                        <p className="mt-2 text-muted-foreground">
                          Your cart is empty
                        </p>
                      </div>
                    ) : (
                      <>
                        <div className="space-y-4">
                          {cart.map((item) => (
                            <div
                              key={item.id}
                              className="flex items-center justify-between py-2"
                            >
                              <div className="flex-1">
                                <p className="font-medium">{item.name}</p>
                                <p className="text-sm text-muted-foreground">
                                  ₹{item.price.toFixed(2)} / {item.unit}
                                </p>
                              </div>
                              <div className="flex items-center gap-2">
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="h-8 w-8"
                                  onClick={() =>
                                    updateCartItemQuantity(
                                      item.id,
                                      item.quantity - 1
                                    )
                                  }
                                >
                                  <Minus className="h-3 w-3" />
                                </Button>
                                <span className="w-8 text-center">
                                  {item.quantity}
                                </span>
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="h-8 w-8"
                                  onClick={() =>
                                    updateCartItemQuantity(
                                      item.id,
                                      item.quantity + 1
                                    )
                                  }
                                >
                                  <Plus className="h-3 w-3" />
                                </Button>
                              </div>
                              <div className="w-20 text-right ml-4">
                                ₹{(item.price * item.quantity).toFixed(2)}
                              </div>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="ml-2"
                                onClick={() =>
                                  updateCartItemQuantity(item.id, 0)
                                }
                              >
                                <X className="h-4 w-4 text-muted-foreground" />
                              </Button>
                            </div>
                          ))}
                        </div>
                        <Separator />
                        <div className="flex justify-between font-medium">
                          <span>Total</span>
                          <span>₹{calculateTotal().toFixed(2)}</span>
                        </div>
                      </>
                    )}
                  </div>
                  <SheetFooter className="flex flex-col gap-4 sm:flex-col">
                    {checkoutStep === 2 ? (
                      <div className="mb-6">
                        <h3 className="font-medium mb-4">
                          Complete Payment with PayPal
                        </h3>
                        <div className="bg-gray-50 p-4 rounded mb-4">
                          <p className="text-sm text-gray-600 mb-2">
                            Amount in USD: $
                            {calculatePriceInUSD(calculateTotal())}
                          </p>
                          <div ref={paypalButtonRef} className="mt-2"></div>
                        </div>
                        <Button
                          variant="outline"
                          className="w-full"
                          onClick={() => setCheckoutStep(1)}
                        >
                          Back to Cart
                        </Button>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          className="flex-1"
                          disabled={cart.length === 0}
                          onClick={clearCart}
                        >
                          Clear Cart
                        </Button>
                        <Button
                          className="flex-1"
                          disabled={cart.length === 0}
                          onClick={handlePlaceOrder}
                        >
                          Place Order
                        </Button>
                      </div>
                    )}
                    <Button variant="ghost" asChild>
                      <a href="#">Save as template for future orders</a>
                    </Button>
                  </SheetFooter>
                </SheetContent>
              </Sheet>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Filters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium mb-2">Categories</h3>
                  <div className="space-y-1">
                    {categories.map((category) => (
                      <Button
                        key={category}
                        variant={
                          selectedCategory === category ? "secondary" : "ghost"
                        }
                        className="w-full justify-start"
                        onClick={() => setSelectedCategory(category)}
                      >
                        {category}
                      </Button>
                    ))}
                  </div>
                </div>
                <Separator />
                <div>
                  <h3 className="text-sm font-medium mb-2">Price Range</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <Input placeholder="Min" type="number" min="0" />
                    <Input placeholder="Max" type="number" min="0" />
                  </div>
                  <Button className="w-full mt-2" variant="outline" size="sm">
                    Apply
                  </Button>
                </div>
                <Separator />
                <div>
                  <h3 className="text-sm font-medium mb-2">Product Tags</h3>
                  <div className="flex flex-wrap gap-1">
                    <Badge variant="outline" className="cursor-pointer">
                      organic
                    </Badge>
                    <Badge variant="outline" className="cursor-pointer">
                      fresh
                    </Badge>
                    <Badge variant="outline" className="cursor-pointer">
                      protein
                    </Badge>
                    <Badge variant="outline" className="cursor-pointer">
                      dairy
                    </Badge>
                    <Badge variant="outline" className="cursor-pointer">
                      grains
                    </Badge>
                  </div>
                </div>
                <Separator />
                <Button variant="ghost" className="w-full" size="sm">
                  <RefreshCcw className="h-4 w-4 mr-2" />
                  Reset Filters
                </Button>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search products..."
                    className="pl-8"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Select defaultValue="relevance">
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="relevance">Relevance</SelectItem>
                    <SelectItem value="price-low">
                      Price: Low to High
                    </SelectItem>
                    <SelectItem value="price-high">
                      Price: High to Low
                    </SelectItem>
                    <SelectItem value="name-asc">Name: A to Z</SelectItem>
                    <SelectItem value="name-desc">Name: Z to A</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Tabs defaultValue="grid">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    Showing {filteredProducts.length} of {products.length}{" "}
                    products
                  </p>
                  <TabsList>
                    <TabsTrigger value="grid">Grid</TabsTrigger>
                    <TabsTrigger value="table">Table</TabsTrigger>
                  </TabsList>
                </div>
                <TabsContent value="grid" className="pt-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {filteredProducts.map((product) => (
                      <Card key={product.id} className="overflow-hidden">
                        <div className="aspect-square w-full bg-muted/50 relative overflow-hidden">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="object-cover w-full h-full"
                          />
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-medium text-base">
                            {product.name}
                          </h3>
                          <div className="flex items-center justify-between mt-1">
                            <p className="text-sm text-muted-foreground">
                              ₹{product.price.toFixed(2)} / {product.unit}
                            </p>
                            <Badge variant="outline">{product.category}</Badge>
                          </div>
                          <div className="mt-2 flex items-center justify-between">
                            <p className="text-xs text-muted-foreground">
                              In stock: {product.stock} {product.unit}
                            </p>
                            <Button
                              size="sm"
                              variant="secondary"
                              onClick={() => addToCart(product)}
                            >
                              Add to Cart
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="table" className="pt-4">
                  <Card>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Product</TableHead>
                          <TableHead>Category</TableHead>
                          <TableHead>Price</TableHead>
                          <TableHead>Stock</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredProducts.map((product) => (
                          <TableRow key={product.id}>
                            <TableCell className="font-medium">
                              <div className="flex items-center">
                                <div className="w-10 h-10 mr-2 rounded-sm overflow-hidden">
                                  <img
                                    src={product.image}
                                    alt={product.name}
                                    className="object-cover w-full h-full"
                                  />
                                </div>
                                {product.name}
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline">
                                {product.category}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              ₹{product.price.toFixed(2)} / {product.unit}
                            </TableCell>
                            <TableCell>
                              {product.stock} {product.unit}
                            </TableCell>
                            <TableCell className="text-right">
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => addToCart(product)}
                              >
                                <ShoppingCart className="h-4 w-4 mr-2" />
                                Add
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
