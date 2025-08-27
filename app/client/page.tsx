"use client";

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
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  AlertCircle,
  ArrowUpRight,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  Clock,
  Download,
  FileText,
  Loader2,
  PackageOpen,
  ShoppingCart,
  Truck,
} from "lucide-react";
import Link from "next/link";

export default function ClientDashboard() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Welcome, Starbucks!
          </h1>
          <p className="text-muted-foreground">
            Here's what's happening with your orders today
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href="/client/reports">
              <FileText className="h-4 w-4 mr-2" />
              Reports
            </Link>
          </Button>
          <Button asChild>
            <Link href="/client/place-order">
              <ShoppingCart className="h-4 w-4 mr-2" />
              Place New Order
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-base font-medium">
              Active Orders
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="text-3xl font-bold">4</div>
            <div className="flex items-center text-sm text-muted-foreground mt-1">
              <span className="inline-flex items-center text-emerald-500 font-medium">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                10%
              </span>
              <span className="ml-1">from last week</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-base font-medium">
              Pending Delivery
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="text-3xl font-bold">2</div>
            <p className="text-xs mt-1 text-muted-foreground">
              Expected within 48 hours
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-base font-medium">
              Completed Orders
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="text-3xl font-bold">27</div>
            <div className="flex items-center text-sm text-muted-foreground mt-1">
              <span className="inline-flex items-center text-emerald-500 font-medium">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                15%
              </span>
              <span className="ml-1">this month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-base font-medium">
              Budget Usage
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="text-3xl font-bold">68%</div>
            <Progress value={68} className="h-2 mt-2" />
            <p className="text-xs mt-1 text-muted-foreground">
              $34,500 of $50,000 used
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-6 gap-6">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
            <CardDescription>
              Your latest orders and their status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="rounded-lg border overflow-hidden">
                <div className="bg-muted/50 px-4 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Badge
                      variant="outline"
                      className="bg-amber-500/10 text-amber-600 border-amber-300"
                    >
                      In Transit
                    </Badge>
                    <span className="font-medium">Order #12345</span>
                  </div>
                  <div className="text-muted-foreground text-sm">
                    Ordered on: 12 Jun 2023
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h4 className="font-medium">Weekly Produce Delivery</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        23 items • $2,456.78
                      </p>
                    </div>
                    <div className="flex flex-col xs:flex-row gap-2">
                      <Button variant="outline" size="sm" asChild>
                        <Link href="/client/tracking">
                          <Truck className="h-4 w-4 mr-2" />
                          Track
                        </Link>
                      </Button>
                      <Button variant="secondary" size="sm">
                        <FileText className="h-4 w-4 mr-2" />
                        Details
                      </Button>
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="relative">
                      <div className="flex items-center justify-between">
                        <div className="flex flex-col items-center">
                          <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
                            <CheckCircle2 className="h-5 w-5" />
                          </div>
                          <span className="text-xs font-medium mt-1">
                            Ordered
                          </span>
                        </div>
                        <div className="flex flex-col items-center">
                          <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
                            <CheckCircle2 className="h-5 w-5" />
                          </div>
                          <span className="text-xs font-medium mt-1">
                            Processed
                          </span>
                        </div>
                        <div className="flex flex-col items-center">
                          <div className="h-8 w-8 rounded-full bg-primary-foreground border-2 border-primary flex items-center justify-center text-primary">
                            <Truck className="h-5 w-5" />
                          </div>
                          <span className="text-xs font-medium mt-1">
                            In Transit
                          </span>
                        </div>
                        <div className="flex flex-col items-center">
                          <div className="h-8 w-8 rounded-full bg-muted border border-border flex items-center justify-center text-muted-foreground">
                            <PackageOpen className="h-5 w-5" />
                          </div>
                          <span className="text-xs font-medium mt-1">
                            Delivered
                          </span>
                        </div>
                      </div>
                      <div className="absolute top-4 left-[calc(12.5%)] right-[calc(12.5%)] h-1 bg-muted">
                        <div className="h-full w-[66%] bg-primary"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border overflow-hidden">
                <div className="bg-muted/50 px-4 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Badge
                      variant="outline"
                      className="bg-emerald-500/10 text-emerald-600 border-emerald-300"
                    >
                      Delivered
                    </Badge>
                    <span className="font-medium">Order #12344</span>
                  </div>
                  <div className="text-muted-foreground text-sm">
                    Ordered on: 10 Jun 2023
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h4 className="font-medium">Dairy and Bread Package</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        12 items • $1,234.56
                      </p>
                    </div>
                    <div className="flex flex-col xs:flex-row gap-2">
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Invoice
                      </Button>
                      <Button variant="secondary" size="sm">
                        <FileText className="h-4 w-4 mr-2" />
                        Details
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border overflow-hidden">
                <div className="bg-muted/50 px-4 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Badge
                      variant="outline"
                      className="bg-blue-500/10 text-blue-600 border-blue-300"
                    >
                      Processing
                    </Badge>
                    <span className="font-medium">Order #12346</span>
                  </div>
                  <div className="text-muted-foreground text-sm">
                    Ordered on: 14 Jun 2023
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h4 className="font-medium">Meat & Seafood Bundle</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        8 items • $3,789.00
                      </p>
                    </div>
                    <div className="flex flex-col xs:flex-row gap-2">
                      <Button variant="outline" size="sm">
                        <Clock className="h-4 w-4 mr-2" />
                        Status
                      </Button>
                      <Button variant="secondary" size="sm">
                        <FileText className="h-4 w-4 mr-2" />
                        Details
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button variant="ghost" size="sm">
              Previous
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/client/order-history">
                View All Orders <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </CardFooter>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Upcoming Deliveries</CardTitle>
            <CardDescription>Scheduled for the next 7 days</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-2 rounded-md">
                  <CalendarClock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium">Wednesday, 16 Jun</h4>
                  <p className="text-sm text-muted-foreground">
                    Order #12345 • ETA: 2:00 PM
                  </p>
                </div>
              </div>
              <Separator />
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-2 rounded-md">
                  <CalendarClock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium">Friday, 18 Jun</h4>
                  <p className="text-sm text-muted-foreground">
                    Order #12346 • ETA: 10:30 AM
                  </p>
                </div>
              </div>
              <Separator />
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-2 rounded-md">
                  <CalendarClock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium">Monday, 21 Jun</h4>
                  <p className="text-sm text-muted-foreground">
                    Order #12348 • ETA: 9:00 AM
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <div className="relative w-full p-4 bg-muted/50 rounded-lg">
              <AlertCircle className="absolute right-4 top-4 h-5 w-5 text-amber-500" />
              <h4 className="font-medium">Low Stock Alert</h4>
              <p className="text-sm text-muted-foreground mt-1">
                3 essential items are running low based on your consumption
                patterns
              </p>
              <Button size="sm" className="mt-3" asChild>
                <Link href="/client/place-order">Place Order</Link>
              </Button>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
