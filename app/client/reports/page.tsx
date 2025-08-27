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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  Tooltip as RechartsTooltip,
} from "recharts";
import {
  ArrowUpRight,
  Calendar,
  Download,
  HelpCircle,
  Info,
  FileText,
  TrendingUp,
  ShoppingCart,
  ArrowDownRight,
  Printer,
  Mail,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

// Mock monthly purchase data
const monthlyPurchaseData = [
  { name: "Jan", amount: 5400 },
  { name: "Feb", amount: 6200 },
  { name: "Mar", amount: 7800 },
  { name: "Apr", amount: 8100 },
  { name: "May", amount: 7500 },
  { name: "Jun", amount: 9200 },
  { name: "Jul", amount: 10500 },
  { name: "Aug", amount: 11200 },
  { name: "Sep", amount: 10800 },
  { name: "Oct", amount: 11500 },
  { name: "Nov", amount: 12800 },
  { name: "Dec", amount: 14200 },
];

// Mock top items data
const topItemsData = [
  { name: "Fresh Tomatoes", value: 1200, category: "Vegetables" },
  { name: "Chicken Breast", value: 980, category: "Meat" },
  { name: "Organic Milk", value: 860, category: "Dairy" },
  { name: "Cheddar Cheese", value: 730, category: "Dairy" },
  { name: "White Rice", value: 650, category: "Grains" },
];

// COLORS for pie chart
const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8"];

// Mock category spending data
const categorySpendingData = [
  { name: "Vegetables", current: 4200, previous: 3800 },
  { name: "Meat", current: 3800, previous: 3600 },
  { name: "Dairy", current: 3200, previous: 2900 },
  { name: "Grains", current: 2600, previous: 2400 },
  { name: "Fruits", current: 2200, previous: 1900 },
];

// Mock monthly comparison data
const monthlyComparisonData = [
  { name: "Jan", current: 5400, previous: 4800 },
  { name: "Feb", current: 6200, previous: 5600 },
  { name: "Mar", current: 7800, previous: 6900 },
  { name: "Apr", current: 8100, previous: 7200 },
  { name: "May", current: 7500, previous: 8000 },
  { name: "Jun", current: 9200, previous: 8100 },
];

// Mock recent orders for reports
const recentOrders = [
  {
    id: "ORD-12345",
    date: "2023-06-12",
    items: 23,
    total: 2456.78,
    category: "Weekly Restock",
  },
  {
    id: "ORD-12344",
    date: "2023-06-10",
    items: 12,
    total: 1234.56,
    category: "Special Order",
  },
  {
    id: "ORD-12343",
    date: "2023-06-05",
    items: 18,
    total: 3789.5,
    category: "Weekly Restock",
  },
  {
    id: "ORD-12342",
    date: "2023-05-28",
    items: 15,
    total: 1876.45,
    category: "Weekly Restock",
  },
  {
    id: "ORD-12341",
    date: "2023-05-20",
    items: 20,
    total: 2345.67,
    category: "Special Order",
  },
];

// Mock recommendations based on data analysis
const recommendations = [
  {
    id: 1,
    title: "Consider increasing Fresh Vegetables order",
    description:
      "Based on your consumption pattern, you might run out before next scheduled delivery.",
    impact: "High",
    category: "Inventory",
  },
  {
    id: 2,
    title: "Seafood purchases show declining trend",
    description:
      "Your seafood orders have decreased by 15% in the last quarter.",
    impact: "Medium",
    category: "Purchasing",
  },
  {
    id: 3,
    title: "Opportunity for bulk dairy discount",
    description:
      "Ordering 20% more dairy products would qualify for an additional 8% discount.",
    impact: "High",
    category: "Cost Saving",
  },
  {
    id: 4,
    title: "Schedule adjustment recommended",
    description:
      "Changing meat deliveries to Tuesdays could reduce overall transit time by 14%.",
    impact: "Medium",
    category: "Logistics",
  },
];

export default function ReportsPage() {
  const [timeRange, setTimeRange] = useState("ytd");
  const [reportType, setReportType] = useState("overview");

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Reports & Analytics
          </h1>
          <p className="text-muted-foreground">
            View insights and analytics for your orders
          </p>
        </div>
        <div className="flex gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Time Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="30d">Last 30 Days</SelectItem>
              <SelectItem value="6m">Last 6 Months</SelectItem>
              <SelectItem value="ytd">Year to Date</SelectItem>
              <SelectItem value="1y">Last Year</SelectItem>
              <SelectItem value="all">All Time</SelectItem>
            </SelectContent>
          </Select>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="spending">Spending Analysis</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Spent (YTD)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$105,428.90</div>
                <div className="flex items-center text-sm text-muted-foreground mt-1">
                  <span className="inline-flex items-center text-emerald-500 font-medium">
                    <ArrowUpRight className="h-3 w-3 mr-1" />
                    12.5%
                  </span>
                  <span className="ml-1">compared to last year</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                  Orders Placed
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">142</div>
                <div className="flex items-center text-sm text-muted-foreground mt-1">
                  <span className="inline-flex items-center text-emerald-500 font-medium">
                    <ArrowUpRight className="h-3 w-3 mr-1" />
                    8.3%
                  </span>
                  <span className="ml-1">increase in frequency</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                  Avg. Order Value
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$742.46</div>
                <div className="flex items-center text-sm text-muted-foreground mt-1">
                  <span className="inline-flex items-center text-rose-500 font-medium">
                    <ArrowDownRight className="h-3 w-3 mr-1" />
                    3.2%
                  </span>
                  <span className="ml-1">compared to last quarter</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                  Most Ordered Category
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">Vegetables</div>
                <div className="flex items-center text-sm text-muted-foreground mt-1">
                  <span>28% of total spending</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Monthly Purchases</CardTitle>
                <CardDescription>
                  Your spending over the past year
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={monthlyPurchaseData}
                      margin={{
                        top: 5,
                        right: 30,
                        left: 20,
                        bottom: 5,
                      }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <RechartsTooltip
                        formatter={(value: number) => [`$${value}`, "Amount"]}
                        labelFormatter={(label: string) => `Month: ${label}`}
                      />
                      <Bar dataKey="amount" fill="#8884d8" name="Amount ($)" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Top Ordered Items</CardTitle>
                <CardDescription>By total quantity ordered</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={topItemsData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) =>
                          `${name} ${(percent * 100).toFixed(0)}%`
                        }
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {topItemsData.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}
                      </Pie>
                      <RechartsTooltip
                        formatter={(value: number) => [
                          `${value} units`,
                          "Quantity",
                        ]}
                        labelFormatter={(label: string) => `${label}`}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Recent Orders</CardTitle>
                  <CardDescription>Your latest 5 orders</CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  <FileText className="h-4 w-4 mr-2" />
                  View All Orders
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">{order.id}</TableCell>
                      <TableCell>
                        {new Date(order.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "numeric",
                          day: "numeric",
                        })}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{order.category}</Badge>
                      </TableCell>
                      <TableCell>{order.items}</TableCell>
                      <TableCell>${order.total.toFixed(2)}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Report
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="spending" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Spending by Category</CardTitle>
                <CardDescription>Current vs. Previous Period</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      layout="vertical"
                      data={categorySpendingData}
                      margin={{
                        top: 20,
                        right: 30,
                        left: 40,
                        bottom: 5,
                      }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis dataKey="name" type="category" />
                      <RechartsTooltip
                        formatter={(value: number) => [`$${value}`, ""]}
                      />
                      <Legend />
                      <Bar
                        dataKey="previous"
                        name="Previous Period"
                        fill="#8884d8"
                      />
                      <Bar
                        dataKey="current"
                        name="Current Period"
                        fill="#82ca9d"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Monthly Comparison</CardTitle>
                <CardDescription>
                  Current Year vs. Previous Year
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={monthlyComparisonData}
                      margin={{
                        top: 20,
                        right: 30,
                        left: 20,
                        bottom: 5,
                      }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <RechartsTooltip
                        formatter={(value: number) => [`$${value}`, ""]}
                      />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="previous"
                        name="Previous Year"
                        stroke="#8884d8"
                        activeDot={{ r: 8 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="current"
                        name="Current Year"
                        stroke="#82ca9d"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Spending Breakdown</CardTitle>
              <CardDescription>
                Detailed analysis of your purchasing patterns
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-medium mb-2">
                    Top Spending Categories
                  </h4>
                  <div className="space-y-2">
                    {categorySpendingData.map((category, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center gap-2">
                          <div
                            className="h-3 w-3 rounded-full"
                            style={{
                              backgroundColor: COLORS[index % COLORS.length],
                            }}
                          ></div>
                          <span>{category.name}</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-sm font-medium">
                            ${category.current.toLocaleString()}
                          </span>
                          <span className="text-xs text-muted-foreground w-20">
                            {(
                              ((category.current - category.previous) /
                                category.previous) *
                              100
                            ).toFixed(1)}
                            %
                            {category.current >= category.previous ? (
                              <ArrowUpRight className="h-3 w-3 inline ml-1 text-emerald-500" />
                            ) : (
                              <ArrowDownRight className="h-3 w-3 inline ml-1 text-rose-500" />
                            )}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="text-sm font-medium mb-2">
                    Spending Insights
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h5 className="font-medium">Highest Growth Category</h5>
                        <Badge
                          variant="outline"
                          className="bg-emerald-500/10 text-emerald-600 border-emerald-300"
                        >
                          +15.8%
                        </Badge>
                      </div>
                      <p className="text-2xl font-bold">Vegetables</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Increased spending by $400 compared to last period
                      </p>
                    </div>
                    <div className="border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h5 className="font-medium">Largest Expense</h5>
                        <Badge variant="outline">28% of Total</Badge>
                      </div>
                      <p className="text-2xl font-bold">Meat Products</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        $3,800 spent in the current period
                      </p>
                    </div>
                    <div className="border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h5 className="font-medium">Cost Saving Opportunity</h5>
                        <Badge
                          variant="outline"
                          className="bg-amber-500/10 text-amber-600 border-amber-300"
                        >
                          Potential
                        </Badge>
                      </div>
                      <p className="text-2xl font-bold">Dairy Products</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Bulk ordering could save up to 12%
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t flex justify-between px-6 py-4">
              <Button variant="outline">
                <Calendar className="h-4 w-4 mr-2" />
                Change Date Range
              </Button>
              <div className="flex gap-2">
                <Button variant="outline">
                  <Printer className="h-4 w-4 mr-2" />
                  Print
                </Button>
                <Button variant="outline">
                  <Mail className="h-4 w-4 mr-2" />
                  Email Report
                </Button>
                <Button>
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
              </div>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="trends" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Order Volume Trends</CardTitle>
              <CardDescription>
                Track how your order patterns have evolved over time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={monthlyPurchaseData}
                    margin={{
                      top: 20,
                      right: 30,
                      left: 20,
                      bottom: 5,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <RechartsTooltip
                      formatter={(value: number) => [`$${value}`, "Amount"]}
                    />
                    <Area
                      type="monotone"
                      dataKey="amount"
                      stroke="#8884d8"
                      fill="#8884d8"
                      fillOpacity={0.2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Seasonal Patterns</CardTitle>
                <CardDescription>
                  Identify seasonal trends in your purchasing behavior
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border rounded-lg p-4">
                    <h3 className="font-medium flex items-center">
                      <TrendingUp className="h-4 w-4 mr-2 text-blue-500" />
                      Summer Trends (Jun-Aug)
                    </h3>
                    <ul className="mt-2 space-y-1 text-sm">
                      <li className="flex justify-between">
                        <span>• Increased fresh produce orders</span>
                        <span className="font-medium text-emerald-600">
                          +25%
                        </span>
                      </li>
                      <li className="flex justify-between">
                        <span>• Decreased frozen goods orders</span>
                        <span className="font-medium text-rose-600">-18%</span>
                      </li>
                      <li className="flex justify-between">
                        <span>• More frequent smaller orders</span>
                        <span className="font-medium text-blue-600">
                          +12 orders
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="border rounded-lg p-4">
                    <h3 className="font-medium flex items-center">
                      <TrendingUp className="h-4 w-4 mr-2 text-amber-500" />
                      Winter Trends (Dec-Feb)
                    </h3>
                    <ul className="mt-2 space-y-1 text-sm">
                      <li className="flex justify-between">
                        <span>• Increased dry goods ordering</span>
                        <span className="font-medium text-emerald-600">
                          +34%
                        </span>
                      </li>
                      <li className="flex justify-between">
                        <span>• Larger bulk orders</span>
                        <span className="font-medium text-emerald-600">
                          +22% per order
                        </span>
                      </li>
                      <li className="flex justify-between">
                        <span>• Decreased specialty items</span>
                        <span className="font-medium text-rose-600">-15%</span>
                      </li>
                    </ul>
                  </div>

                  <div className="border rounded-lg p-4">
                    <h3 className="font-medium flex items-center">
                      <TrendingUp className="h-4 w-4 mr-2 text-emerald-500" />
                      Holiday Peaks (Nov & Dec)
                    </h3>
                    <ul className="mt-2 space-y-1 text-sm">
                      <li className="flex justify-between">
                        <span>• Specialty item orders increase</span>
                        <span className="font-medium text-emerald-600">
                          +68%
                        </span>
                      </li>
                      <li className="flex justify-between">
                        <span>• Advance ordering timeframe</span>
                        <span className="font-medium text-blue-600">
                          +5 days
                        </span>
                      </li>
                      <li className="flex justify-between">
                        <span>• Premium product selection</span>
                        <span className="font-medium text-emerald-600">
                          +42%
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Product Category Trends</CardTitle>
                <CardDescription>
                  How your product mix has changed
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={[
                        {
                          month: "Jan",
                          vegetables: 1200,
                          meat: 900,
                          dairy: 700,
                          grains: 500,
                          fruits: 800,
                        },
                        {
                          month: "Feb",
                          vegetables: 1400,
                          meat: 950,
                          dairy: 850,
                          grains: 650,
                          fruits: 700,
                        },
                        {
                          month: "Mar",
                          vegetables: 1800,
                          meat: 1050,
                          dairy: 900,
                          grains: 700,
                          fruits: 900,
                        },
                        {
                          month: "Apr",
                          vegetables: 2000,
                          meat: 1150,
                          dairy: 950,
                          grains: 800,
                          fruits: 950,
                        },
                        {
                          month: "May",
                          vegetables: 1900,
                          meat: 1250,
                          dairy: 1050,
                          grains: 750,
                          fruits: 1000,
                        },
                        {
                          month: "Jun",
                          vegetables: 2200,
                          meat: 1300,
                          dairy: 1100,
                          grains: 850,
                          fruits: 1200,
                        },
                      ]}
                      margin={{
                        top: 20,
                        right: 30,
                        left: 20,
                        bottom: 5,
                      }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <RechartsTooltip />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="vegetables"
                        stroke="#82ca9d"
                        name="Vegetables"
                      />
                      <Line
                        type="monotone"
                        dataKey="meat"
                        stroke="#ff7300"
                        name="Meat"
                      />
                      <Line
                        type="monotone"
                        dataKey="dairy"
                        stroke="#0088FE"
                        name="Dairy"
                      />
                      <Line
                        type="monotone"
                        dataKey="grains"
                        stroke="#FFBB28"
                        name="Grains"
                      />
                      <Line
                        type="monotone"
                        dataKey="fruits"
                        stroke="#FF8042"
                        name="Fruits"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 border rounded-lg p-4 bg-muted/30">
                  <h4 className="text-sm font-medium mb-2 flex items-center">
                    <Info className="h-4 w-4 mr-2" />
                    Key Insights
                  </h4>
                  <ul className="space-y-1 text-sm">
                    <li>• Vegetables show consistent growth over time</li>
                    <li>• Meat category spending growing steadily</li>
                    <li>• Seasonal increase in fruits during summer months</li>
                    <li>• Dairy products show stable demand patterns</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="recommendations" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommendations.map((rec) => (
              <Card key={rec.id}>
                <CardHeader className="pb-2">
                  <div className="flex justify-between">
                    <CardTitle className="text-base">{rec.title}</CardTitle>
                    <Badge
                      variant="outline"
                      className={
                        rec.impact === "High"
                          ? "bg-emerald-500/10 text-emerald-600 border-emerald-300"
                          : rec.impact === "Medium"
                          ? "bg-amber-500/10 text-amber-600 border-amber-300"
                          : "bg-blue-500/10 text-blue-600 border-blue-300"
                      }
                    >
                      {rec.impact} Impact
                    </Badge>
                  </div>
                  <CardDescription>{rec.category}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{rec.description}</p>
                </CardContent>
                <CardFooter className="flex justify-end border-t pt-4">
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <HelpCircle className="h-4 w-4 mr-2" />
                          Learn More
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="w-[200px] text-xs">
                          This recommendation is based on your order history and
                          consumption patterns. Click to view detailed analysis.
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                  <Button size="sm" variant="outline">
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Take Action
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Predictive Analysis</CardTitle>
              <CardDescription>
                Forecasted consumption based on current patterns
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={[
                      { month: "Jan", actual: 5400, predicted: null },
                      { month: "Feb", actual: 6200, predicted: null },
                      { month: "Mar", actual: 7800, predicted: null },
                      { month: "Apr", actual: 8100, predicted: null },
                      { month: "May", actual: 7500, predicted: null },
                      { month: "Jun", actual: 9200, predicted: null },
                      { month: "Jul", actual: null, predicted: 9800 },
                      { month: "Aug", actual: null, predicted: 10300 },
                      { month: "Sep", actual: null, predicted: 11200 },
                      { month: "Oct", actual: null, predicted: 12400 },
                      { month: "Nov", actual: null, predicted: 13600 },
                      { month: "Dec", actual: null, predicted: 15000 },
                    ]}
                    margin={{
                      top: 20,
                      right: 30,
                      left: 20,
                      bottom: 5,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <RechartsTooltip
                      formatter={(value: number) => [`$${value}`, ""]}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="actual"
                      name="Actual Spending"
                      stroke="#8884d8"
                      activeDot={{ r: 8 }}
                      strokeWidth={2}
                    />
                    <Line
                      type="monotone"
                      dataKey="predicted"
                      name="Predicted Spending"
                      stroke="#82ca9d"
                      strokeDasharray="5 5"
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 p-4 border rounded-lg bg-muted/20">
                <h4 className="font-medium mb-2">Prediction Insights</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <TrendingUp className="h-3 w-3 text-primary" />
                    </div>
                    <span>
                      <strong>Projected Annual Spending:</strong> Your spending
                      is projected to reach $144,500 by year end, an increase of
                      18.2% over last year.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <TrendingUp className="h-3 w-3 text-primary" />
                    </div>
                    <span>
                      <strong>Seasonal Peak:</strong> We expect your highest
                      spending period to be November-December due to holiday
                      season requirements.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <TrendingUp className="h-3 w-3 text-primary" />
                    </div>
                    <span>
                      <strong>Budget Planning:</strong> Consider adjusting your
                      Q4 budget to accommodate the projected 15% increase in
                      order volume.
                    </span>
                  </li>
                </ul>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between border-t pt-4">
              <Button variant="outline">Update Predictions</Button>
              <Button>Download Forecast</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
