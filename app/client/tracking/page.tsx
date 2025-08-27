"use client";

import { useState, useEffect } from "react";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Download,
  ExternalLink,
  MapPin,
  PackageOpen,
  RefreshCw,
  Search,
  Truck,
  UserRound,
} from "lucide-react";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Link from "next/link";
import {
  GoogleMap,
  LoadScript,
  Marker,
  DirectionsRenderer,
  DirectionsService,
} from "@react-google-maps/api";

// Define types for orders
interface OrderLocation {
  lat: number;
  lng: number;
}

interface OrderStep {
  name: string;
  completed: boolean;
  timestamp: string | null;
}

interface Order {
  id: string;
  description: string;
  status: string;
  progress: number;
  eta: string;
  driver: string | null;
  vehicleId: string | null;
  currentLocation: string;
  items: number;
  coordinates: OrderLocation;
  destination: OrderLocation;
  steps: OrderStep[];
}

// Google Maps styles (Uber-like)
const mapStyles = [
  {
    elementType: "geometry",
    stylers: [{ color: "#f5f5f5" }],
  },
  {
    elementType: "labels.icon",
    stylers: [{ visibility: "off" }],
  },
  {
    elementType: "labels.text.fill",
    stylers: [{ color: "#333333" }],
  },
  {
    elementType: "labels.text.stroke",
    stylers: [{ color: "#ffffff" }],
  },
  {
    featureType: "administrative",
    elementType: "geometry.fill",
    stylers: [{ color: "#e3e3e3" }],
  },
  {
    featureType: "landscape",
    elementType: "geometry",
    stylers: [{ color: "#dcdcdc" }],
  },
  {
    featureType: "road",
    elementType: "geometry",
    stylers: [{ color: "#b0b0b0" }],
  },
  {
    featureType: "water",
    elementType: "geometry",
    stylers: [{ color: "#a2c4c9" }],
  },
];

// Mock active orders data
const activeOrders: Order[] = [
  {
    id: "ORD-12345",
    description: "Weekly Produce Delivery",
    status: "In Transit",
    progress: 66,
    eta: "2023-06-16T14:00:00",
    driver: "Michael Johnson",
    vehicleId: "DL-5678",
    currentLocation: "Thane, Mumbai",
    items: 23,
    // Thane coordinates
    coordinates: {
      lat: 19.2183,
      lng: 72.9781,
    },
    // Nerul coordinates
    destination: {
      lat: 19.0368,
      lng: 73.0158,
    },
    steps: [
      {
        name: "Order Placed",
        completed: true,
        timestamp: "2023-06-12T10:30:00",
      },
      { name: "Processing", completed: true, timestamp: "2023-06-13T08:15:00" },
      {
        name: "Out for Delivery",
        completed: true,
        timestamp: "2023-06-16T08:30:00",
      },
      { name: "Delivered", completed: false, timestamp: null },
    ],
  },
  {
    id: "ORD-12346",
    description: "Meat & Seafood Bundle",
    status: "Processing",
    progress: 33,
    eta: "2023-06-18T10:30:00",
    driver: null,
    vehicleId: null,
    currentLocation: "Andheri Warehouse, Mumbai",
    items: 8,
    // Andheri coordinates
    coordinates: {
      lat: 19.1136,
      lng: 72.8697,
    },
    // Bandra coordinates
    destination: {
      lat: 19.0596,
      lng: 72.8295,
    },
    steps: [
      {
        name: "Order Placed",
        completed: true,
        timestamp: "2023-06-14T15:45:00",
      },
      { name: "Processing", completed: true, timestamp: "2023-06-15T09:20:00" },
      { name: "Out for Delivery", completed: false, timestamp: null },
      { name: "Delivered", completed: false, timestamp: null },
    ],
  },
  {
    id: "ORD-12347",
    description: "Bakery Items Rush Delivery",
    status: "Out for Delivery",
    progress: 75,
    eta: "2023-06-16T11:00:00",
    driver: "Sarah Williams",
    vehicleId: "DL-8901",
    currentLocation: "Powai, Mumbai",
    items: 5,
    // Powai coordinates
    coordinates: {
      lat: 19.1207,
      lng: 72.9079,
    },
    // Dadar coordinates
    destination: {
      lat: 19.0178,
      lng: 72.8478,
    },
    steps: [
      {
        name: "Order Placed",
        completed: true,
        timestamp: "2023-06-15T18:10:00",
      },
      { name: "Processing", completed: true, timestamp: "2023-06-16T06:30:00" },
      {
        name: "Out for Delivery",
        completed: true,
        timestamp: "2023-06-16T09:15:00",
      },
      { name: "Delivered", completed: false, timestamp: null },
    ],
  },
  {
    id: "ORD-12348",
    description: "Beverages Restock",
    status: "Preparing",
    progress: 15,
    eta: "2023-06-21T09:00:00",
    driver: null,
    vehicleId: null,
    currentLocation: "Vashi Warehouse, Navi Mumbai",
    items: 17,
    // Vashi coordinates
    coordinates: {
      lat: 19.0748,
      lng: 72.992,
    },
    // Kharghar coordinates
    destination: {
      lat: 19.0544,
      lng: 73.0686,
    },
    steps: [
      {
        name: "Order Placed",
        completed: true,
        timestamp: "2023-06-15T14:20:00",
      },
      { name: "Processing", completed: false, timestamp: null },
      { name: "Out for Delivery", completed: false, timestamp: null },
      { name: "Delivered", completed: false, timestamp: null },
    ],
  },
];

// Google Maps component for tracking
interface TrackingMapProps {
  orders: Order[];
  fullscreen?: boolean;
}

interface MapIcon {
  url: string;
  scaledSize: google.maps.Size;
}

const TrackingMap: React.FC<TrackingMapProps> = ({
  orders,
  fullscreen = false,
}) => {
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [truckIcon, setTruckIcon] = useState<MapIcon | null>(null);
  const [destinationIcon, setDestinationIcon] = useState<MapIcon | null>(null);
  const [processingIcon, setProcessingIcon] = useState<MapIcon | null>(null);
  const GOOGLE_MAPS_API_KEY = "";

  // Mumbai center coordinates as default (near Sion)
  const center = { lat: 19.076, lng: 72.8777 };

  const containerStyle = {
    width: "100%",
    height: fullscreen ? "600px" : "400px",
    borderRadius: "0.5rem",
  };

  // Set icons when map loads
  useEffect(() => {
    if (window.google && window.google.maps) {
      setTruckIcon({
        url: "https://maps.google.com/mapfiles/ms/icons/blue-dot.png",
        scaledSize: new window.google.maps.Size(40, 40),
      });

      setDestinationIcon({
        url: "https://maps.google.com/mapfiles/ms/icons/red-dot.png",
        scaledSize: new window.google.maps.Size(30, 30),
      });

      setProcessingIcon({
        url: "https://maps.google.com/mapfiles/ms/icons/green-dot.png",
        scaledSize: new window.google.maps.Size(30, 30),
      });
    }
  }, [map]);

  // Draw routes when map and icons are loaded
  useEffect(() => {
    if (
      map &&
      window.google &&
      window.google.maps &&
      truckIcon &&
      destinationIcon &&
      processingIcon &&
      orders.length > 0
    ) {
      // Filter orders in transit
      const inTransitOrders = orders.filter(
        (order) =>
          order.status === "In Transit" || order.status === "Out for Delivery"
      );

      if (inTransitOrders.length > 0) {
        // Create directions service
        const directionsService = new window.google.maps.DirectionsService();

        // Calculate and render route for each in-transit order
        inTransitOrders.forEach((order, index) => {
          const request = {
            origin: { lat: order.coordinates.lat, lng: order.coordinates.lng },
            destination: {
              lat: order.destination.lat,
              lng: order.destination.lng,
            },
            travelMode: window.google.maps.TravelMode.DRIVING,
          };

          directionsService.route(request, (result, status) => {
            if (status === window.google.maps.DirectionsStatus.OK && result) {
              const directionsRenderer =
                new window.google.maps.DirectionsRenderer({
                  map: map,
                  directions: result,
                  suppressMarkers: true,
                  polylineOptions: {
                    strokeColor: "#3b82f6",
                    strokeWeight: 5,
                    strokeOpacity: 0.7,
                  },
                });

              // Add time info on the route
              if (result.routes[0] && result.routes[0].legs[0]) {
                const leg = result.routes[0].legs[0];
                if (leg.duration) {
                  const time = leg.duration.text;
                  const midLat =
                    (leg.start_location.lat() + leg.end_location.lat()) / 2;
                  const midLng =
                    (leg.start_location.lng() + leg.end_location.lng()) / 2;

                  new window.google.maps.Marker({
                    position: { lat: midLat, lng: midLng },
                    map: map,
                    icon: {
                      path: window.google.maps.SymbolPath.CIRCLE,
                      scale: 0,
                    },
                    label: {
                      text: time,
                      color: "#000000",
                      fontSize: "12px",
                      fontWeight: "bold",
                    },
                  });
                }
              }
            }
          });
        });
      }

      // Add info windows to all markers
      orders.forEach((order) => {
        const isInTransit =
          order.status === "In Transit" || order.status === "Out for Delivery";

        // Current location marker
        const infoWindow = new window.google.maps.InfoWindow({
          content: `
            <div style="padding: 10px;">
              <h3 style="margin: 0; font-weight: bold;">${order.id}</h3>
              <p style="margin: 5px 0;">${order.description}</p>
              <p style="margin: 5px 0; font-weight: bold;">Status: ${order.status}</p>
              <p style="margin: 5px 0;">Location: ${order.currentLocation}</p>
            </div>
          `,
        });

        const marker = new window.google.maps.Marker({
          position: { lat: order.coordinates.lat, lng: order.coordinates.lng },
          map: map,
          icon: isInTransit ? truckIcon : processingIcon,
          title: `${order.id}: ${order.description}`,
        });

        marker.addListener("click", () => {
          infoWindow.open(map, marker);
        });

        // Destination marker for in-transit orders
        if (isInTransit) {
          const destInfoWindow = new window.google.maps.InfoWindow({
            content: `
              <div style="padding: 10px;">
                <h3 style="margin: 0; font-weight: bold;">Destination</h3>
                <p style="margin: 5px 0;">${order.id}</p>
                <p style="margin: 5px 0;">ETA: ${new Date(
                  order.eta
                ).toLocaleTimeString()}</p>
              </div>
            `,
          });

          const destMarker = new window.google.maps.Marker({
            position: {
              lat: order.destination.lat,
              lng: order.destination.lng,
            },
            map: map,
            icon: destinationIcon,
            title: `Destination for ${order.id}`,
          });

          destMarker.addListener("click", () => {
            destInfoWindow.open(map, destMarker);
          });
        }
      });
    }
  }, [map, truckIcon, destinationIcon, processingIcon, orders]);

  const onLoad = (mapInstance: google.maps.Map) => {
    setMap(mapInstance);

    // Fit map bounds to include all markers
    if (
      orders.length > 0 &&
      mapInstance &&
      window.google &&
      window.google.maps
    ) {
      const bounds = new window.google.maps.LatLngBounds();

      orders.forEach((order) => {
        bounds.extend({
          lat: order.coordinates.lat,
          lng: order.coordinates.lng,
        });

        if (
          order.status === "In Transit" ||
          order.status === "Out for Delivery"
        ) {
          bounds.extend({
            lat: order.destination.lat,
            lng: order.destination.lng,
          });
        }
      });

      mapInstance.fitBounds(bounds);

      // Set initial zoom to show Thane to Nerul route clearly
      if (
        orders.some(
          (order) =>
            order.currentLocation.includes("Thane") &&
            (order.status === "In Transit" ||
              order.status === "Out for Delivery")
        )
      ) {
        setTimeout(() => {
          mapInstance.setZoom(11);
        }, 100);
      }
    }
  };

  const onUnmount = () => {
    setMap(null);
  };

  return (
    <LoadScript googleMapsApiKey={GOOGLE_MAPS_API_KEY}>
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={11}
        onLoad={onLoad}
        onUnmount={onUnmount}
        options={{
          styles: mapStyles,
          disableDefaultUI: false,
          zoomControl: true,
          streetViewControl: false,
          mapTypeControl: true,
          fullscreenControl: fullscreen,
        }}
      ></GoogleMap>
    </LoadScript>
  );
};

export default function TrackingPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<
    (typeof activeOrders)[0] | null
  >(null);
  const [mapDialogOpen, setMapDialogOpen] = useState(false);
  const [mapLoaded, setMapLoaded] = useState(false);

  const filteredOrders = activeOrders.filter(
    (order) =>
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Check if the map script has loaded
  useEffect(() => {
    const checkMapLoaded = setInterval(() => {
      if (window.google && window.google.maps) {
        setMapLoaded(true);
        clearInterval(checkMapLoaded);
      }
    }, 500);

    return () => clearInterval(checkMapLoaded);
  }, []);

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      hour12: true,
    });
  };

  const calculateRemainingTime = (etaString: string) => {
    const now = new Date();
    const eta = new Date(etaString);
    const diffMs = eta.getTime() - now.getTime();

    if (diffMs <= 0) return "Arriving soon";

    const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMins = Math.round((diffMs % (1000 * 60 * 60)) / (1000 * 60));

    if (diffHrs > 0) {
      return `${diffHrs}h ${diffMins}m remaining`;
    } else {
      return `${diffMins}m remaining`;
    }
  };

  const handleOrderSelect = (order: (typeof activeOrders)[0]) => {
    setSelectedOrder(order);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Order Tracking</h1>
          <p className="text-muted-foreground">
            Monitor your active orders in real-time
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => window.location.reload()}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Select defaultValue="all">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter orders" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Active Orders</SelectItem>
              <SelectItem value="transit">In Transit</SelectItem>
              <SelectItem value="processing">Processing</SelectItem>
              <SelectItem value="preparing">Preparing</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search by order ID or description..."
          className="pl-8"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <Tabs defaultValue="map" className="space-y-4">
        <TabsList>
          <TabsTrigger value="map">Map View</TabsTrigger>
          <TabsTrigger value="list">List View</TabsTrigger>
          <TabsTrigger value="calendar">Calendar</TabsTrigger>
        </TabsList>
        <TabsContent value="map" className="space-y-4">
          <Card>
            <CardContent className="p-6">
              <div className="aspect-video relative rounded-md flex items-center justify-center overflow-hidden">
                <TrackingMap orders={filteredOrders} />
                <div className="absolute bottom-4 right-4">
                  <Button onClick={() => setMapDialogOpen(true)}>
                    Open Fullscreen Map
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Dialog open={mapDialogOpen} onOpenChange={setMapDialogOpen}>
            <DialogContent className="max-w-5xl">
              <DialogHeader>
                <DialogTitle>Live Order Tracking Map</DialogTitle>
                <DialogDescription>
                  Track all your active orders in real-time
                </DialogDescription>
              </DialogHeader>
              <div className="w-full rounded-md overflow-hidden">
                <TrackingMap orders={filteredOrders} fullscreen={true} />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="bg-blue-500 h-3 w-3 rounded-full"></div>
                  <span>Delivery Route</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center">
                    <Truck className="h-4 w-4 text-blue-600" />
                    <span className="ml-1">In Transit</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center">
                    <PackageOpen className="h-4 w-4 text-green-600" />
                    <span className="ml-1">Processing</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 text-red-600" />
                    <span className="ml-1">Destination</span>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredOrders.map((order) => (
              <Card key={order.id} className="overflow-hidden">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-base font-medium">
                        {order.id}
                      </CardTitle>
                      <CardDescription>{order.description}</CardDescription>
                    </div>
                    <Badge
                      variant="outline"
                      className={
                        order.status === "In Transit"
                          ? "bg-amber-500/10 text-amber-600 border-amber-300"
                          : order.status === "Processing"
                          ? "bg-blue-500/10 text-blue-600 border-blue-300"
                          : order.status === "Out for Delivery"
                          ? "bg-emerald-500/10 text-emerald-600 border-emerald-300"
                          : "bg-slate-500/10 text-slate-600 border-slate-300"
                      }
                    >
                      {order.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="pb-2">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground flex items-center">
                        <Clock className="mr-1 h-4 w-4" />
                        ETA: {formatDateTime(order.eta)}
                      </span>
                      <span className="font-medium">
                        {calculateRemainingTime(order.eta)}
                      </span>
                    </div>
                    <Progress value={order.progress} className="h-2" />
                    <div className="flex justify-between text-xs text-muted-foreground pt-1">
                      <span>Order Placed</span>
                      <span>Processing</span>
                      <span>Out for Delivery</span>
                      <span>Delivered</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full mt-2"
                    onClick={() => handleOrderSelect(order)}
                  >
                    View Details
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="list" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Active Orders</CardTitle>
              <CardDescription>
                All orders currently in progress
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {filteredOrders.map((order) => (
                  <div key={order.id} className="space-y-2">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                      <div>
                        <h3 className="font-medium text-base flex items-center">
                          {order.id}{" "}
                          <Badge variant="outline" className="ml-2">
                            {order.items} items
                          </Badge>
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {order.description}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge
                          variant="outline"
                          className={
                            order.status === "In Transit"
                              ? "bg-amber-500/10 text-amber-600 border-amber-300"
                              : order.status === "Processing"
                              ? "bg-blue-500/10 text-blue-600 border-blue-300"
                              : order.status === "Out for Delivery"
                              ? "bg-emerald-500/10 text-emerald-600 border-emerald-300"
                              : "bg-slate-500/10 text-slate-600 border-slate-300"
                          }
                        >
                          {order.status}
                        </Badge>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleOrderSelect(order)}
                        >
                          Details
                        </Button>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-muted-foreground">
                          ETA: {formatDateTime(order.eta)}
                        </span>
                        <span className="font-medium">
                          {calculateRemainingTime(order.eta)}
                        </span>
                      </div>
                      <Progress value={order.progress} className="h-2" />
                    </div>
                    <Separator className="my-3" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="calendar" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Delivery Calendar</CardTitle>
              <CardDescription>Upcoming deliveries this week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-7 gap-2">
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                    (day, i) => (
                      <div key={i} className="text-center font-medium text-sm">
                        {day}
                      </div>
                    )
                  )}
                  {Array.from({ length: 3 }).map((_, i) => (
                    <div
                      key={i}
                      className="aspect-square flex items-center justify-center rounded-md bg-muted/40 text-muted-foreground text-sm"
                    ></div>
                  ))}
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div
                      key={i + 3}
                      className={`aspect-square flex flex-col items-center justify-center rounded-md border ${
                        i === 3 ? "bg-primary/10 border-primary" : ""
                      } text-sm`}
                    >
                      {i + 13}
                      {i === 0 && (
                        <div className="h-1.5 w-1.5 bg-blue-500 rounded-full mt-1"></div>
                      )}
                      {i === 1 && (
                        <div className="h-1.5 w-1.5 bg-emerald-500 rounded-full mt-1"></div>
                      )}
                      {i === 3 && (
                        <>
                          <div className="h-1.5 w-1.5 bg-amber-500 rounded-full mt-1"></div>
                          <div className="h-1.5 w-1.5 bg-emerald-500 rounded-full mt-0.5"></div>
                        </>
                      )}
                    </div>
                  ))}
                  {Array.from({ length: 7 }).map((_, i) => (
                    <div
                      key={i + 7}
                      className={`aspect-square flex flex-col items-center justify-center rounded-md border text-sm`}
                    >
                      {i + 17}
                      {i === 1 && (
                        <div className="h-1.5 w-1.5 bg-blue-500 rounded-full mt-1"></div>
                      )}
                    </div>
                  ))}
                  {Array.from({ length: 7 }).map((_, i) => (
                    <div
                      key={i + 14}
                      className={`aspect-square flex flex-col items-center justify-center rounded-md border text-sm`}
                    >
                      {i + 24}
                      {i === 0 && (
                        <div className="h-1.5 w-1.5 bg-blue-500 rounded-full mt-1"></div>
                      )}
                    </div>
                  ))}
                  {Array.from({ length: 3 }).map((_, i) => (
                    <div
                      key={i + 21}
                      className="aspect-square flex items-center justify-center rounded-md bg-muted/40 text-muted-foreground text-sm"
                    >
                      {i + 1}
                    </div>
                  ))}
                </div>

                <div className="bg-muted/40 rounded-lg p-3">
                  <h4 className="font-medium">Today's Deliveries</h4>
                  <div className="mt-2 space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="bg-amber-500/10 p-2 rounded-md mt-0.5">
                        <Truck className="h-4 w-4 text-amber-600" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">
                          {activeOrders[0].id}: {activeOrders[0].description}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          ETA: {formatDateTime(activeOrders[0].eta)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="bg-emerald-500/10 p-2 rounded-md mt-0.5">
                        <Truck className="h-4 w-4 text-emerald-600" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">
                          {activeOrders[2].id}: {activeOrders[2].description}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          ETA: {formatDateTime(activeOrders[2].eta)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {selectedOrder && (
        <Card className="border-primary/50">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-lg">
                  Order Details: {selectedOrder.id}
                </CardTitle>
                <CardDescription>{selectedOrder.description}</CardDescription>
              </div>
              <Badge
                variant="outline"
                className={
                  selectedOrder.status === "In Transit"
                    ? "bg-amber-500/10 text-amber-600 border-amber-300"
                    : selectedOrder.status === "Processing"
                    ? "bg-blue-500/10 text-blue-600 border-blue-300"
                    : selectedOrder.status === "Out for Delivery"
                    ? "bg-emerald-500/10 text-emerald-600 border-emerald-300"
                    : "bg-slate-500/10 text-slate-600 border-slate-300"
                }
              >
                {selectedOrder.status}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                <Clock className="h-4 w-4 inline-block mr-1" />
                ETA: {formatDateTime(selectedOrder.eta)}
              </div>
              <div className="font-medium">
                {calculateRemainingTime(selectedOrder.eta)}
              </div>
            </div>

            <div className="relative">
              <div className="flex items-center justify-between mb-2">
                {selectedOrder.steps.map((step, index) => (
                  <div key={index} className="flex flex-col items-center z-10">
                    <div
                      className={`h-10 w-10 rounded-full flex items-center justify-center ${
                        step.completed
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted border border-border text-muted-foreground"
                      }`}
                    >
                      {step.completed ? (
                        <CheckCircle2 className="h-5 w-5" />
                      ) : (
                        index + 1
                      )}
                    </div>
                    <span className="mt-2 text-xs font-medium text-center">
                      {step.name}
                    </span>
                    {step.timestamp && (
                      <span className="mt-1 text-xs text-muted-foreground">
                        {new Date(step.timestamp).toLocaleString("en-US", {
                          month: "short",
                          day: "numeric",
                          hour: "numeric",
                          minute: "numeric",
                          hour12: true,
                        })}
                      </span>
                    )}
                  </div>
                ))}
              </div>
              <div className="absolute top-5 left-0 right-0 h-0.5 bg-muted">
                <div
                  className="h-full bg-primary"
                  style={{ width: `${selectedOrder.progress}%` }}
                ></div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-sm font-medium">Delivery Information</h3>
                <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Delivery Location</p>
                      <p className="text-sm">Starbucks Corporate HQ</p>
                      <p className="text-sm">2401 Utah Avenue South</p>
                      <p className="text-sm">Seattle, WA 98134</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Calendar className="h-4 w-4 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Expected Delivery</p>
                      <p className="text-sm">
                        {formatDateTime(selectedOrder.eta)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {selectedOrder.status === "In Transit" ||
              selectedOrder.status === "Out for Delivery" ? (
                <div className="space-y-4">
                  <h3 className="text-sm font-medium">Shipment Information</h3>
                  <div className="rounded-lg overflow-hidden h-[200px]">
                    <TrackingMap orders={[selectedOrder]} />
                  </div>
                  <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                    <div className="flex items-start gap-3">
                      <UserRound className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">Driver</p>
                        <p className="text-sm">{selectedOrder.driver}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Truck className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">Vehicle ID</p>
                        <p className="text-sm">{selectedOrder.vehicleId}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <h3 className="text-sm font-medium">
                    Processing Information
                  </h3>
                  <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">Current Location</p>
                        <p className="text-sm">
                          {selectedOrder.currentLocation}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <PackageOpen className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">Items</p>
                        <p className="text-sm">
                          {selectedOrder.items} items being prepared
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <AlertCircle className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">Status Update</p>
                        <p className="text-sm">
                          Order is being prepared for shipment
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
          <CardFooter className="flex gap-2 flex-wrap">
            <Button variant="outline" asChild>
              <Link href={`/client/order-history?id=${selectedOrder.id}`}>
                View Order Details
                <ExternalLink className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button>Contact Support</Button>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}
