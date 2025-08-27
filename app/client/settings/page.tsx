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
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Plus,
} from "@/components/ui/avatar";
import {
  AlertCircle,
  Bell,
  BellOff,
  Camera,
  CreditCard,
  HelpCircle,
  Info,
  Key,
  Lock,
  LogOut,
  Mail,
  MailCheck,
  Phone,
  Save,
  Shield,
  User,
  UserCog,
  Wallet,
} from "lucide-react";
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
import { toast } from "sonner";

export default function SettingsPage() {
  const [passwordDialogOpen, setPasswordDialogOpen] = useState(false);
  const [deleteAccountDialogOpen, setDeleteAccountDialogOpen] = useState(false);

  const handleSaveProfile = () => {
    toast.success("Profile information updated successfully");
  };

  const handleChangePassword = () => {
    // In a real app, you would validate and submit the password change
    toast.success("Password changed successfully");
    setPasswordDialogOpen(false);
  };

  const handleSaveNotifications = () => {
    toast.success("Notification preferences updated");
  };

  const handleSavePayment = () => {
    toast.success("Payment information updated");
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Account & Settings
          </h1>
          <p className="text-muted-foreground">
            Manage your account information and preferences
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <HelpCircle className="h-4 w-4 mr-2" />
            Help & Support
          </Button>
        </div>
      </div>

      <Tabs defaultValue="profile" className="space-y-4">
        <TabsList>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="billing">Billing & Payments</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>
                Manage your personal and business information
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="flex flex-col items-center">
                  <Avatar className="h-24 w-24">
                    <AvatarImage
                      src="/placeholder-user.jpg"
                      alt="Company Logo"
                    />
                    <AvatarFallback>SC</AvatarFallback>
                  </Avatar>
                  <div className="mt-2 flex flex-col items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Camera className="h-4 w-4 mr-2" />
                      Change Logo
                    </Button>
                    <p className="text-xs text-muted-foreground">
                      JPG, PNG or GIF. Max size 2MB.
                    </p>
                  </div>
                </div>
                <div className="flex-1 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="companyName">Business Name</Label>
                      <Input id="companyName" defaultValue="Starbucks" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="businessType">Business Type</Label>
                      <Select defaultValue="restaurant">
                        <SelectTrigger id="businessType">
                          <SelectValue placeholder="Select business type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="restaurant">Restaurant</SelectItem>
                          <SelectItem value="cafe">Café</SelectItem>
                          <SelectItem value="hotel">Hotel</SelectItem>
                          <SelectItem value="catering">
                            Catering Service
                          </SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contactName">Primary Contact Name</Label>
                      <Input id="contactName" defaultValue="John Smith" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contactPosition">Position</Label>
                      <Input
                        id="contactPosition"
                        defaultValue="Purchasing Manager"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        defaultValue="john.smith@starbucks.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        defaultValue="+1 (206) 555-0100"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address">Business Address</Label>
                    <Textarea
                      id="address"
                      defaultValue="2401 Utah Avenue South, Seattle, WA 98134"
                      className="min-h-[80px]"
                    />
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="font-medium">Business Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="taxId">Tax ID / Business Number</Label>
                    <Input id="taxId" defaultValue="12-3456789" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="establishedDate">Established Date</Label>
                    <Input
                      id="establishedDate"
                      type="date"
                      defaultValue="1971-03-30"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="locations">Number of Locations</Label>
                    <Input id="locations" type="number" defaultValue="35000" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="industry">Industry</Label>
                    <Select defaultValue="foodservice">
                      <SelectTrigger id="industry">
                        <SelectValue placeholder="Select industry" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="foodservice">
                          Food Service
                        </SelectItem>
                        <SelectItem value="hospitality">Hospitality</SelectItem>
                        <SelectItem value="healthcare">Healthcare</SelectItem>
                        <SelectItem value="education">Education</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between border-t pt-6">
              <Button variant="outline">Cancel</Button>
              <Button onClick={handleSaveProfile}>
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>
                Manage how and when you receive notifications
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="font-medium">Email Notifications</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MailCheck className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <Label htmlFor="email-orders">Order Updates</Label>
                        <p className="text-sm text-muted-foreground">
                          Receive notifications about your order status
                        </p>
                      </div>
                    </div>
                    <Switch id="email-orders" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MailCheck className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <Label htmlFor="email-inventory">
                          Inventory Alerts
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          Get notified about inventory changes and restocks
                        </p>
                      </div>
                    </div>
                    <Switch id="email-inventory" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MailCheck className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <Label htmlFor="email-promos">
                          Promotions & Offers
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          Receive special offers, discounts and promotions
                        </p>
                      </div>
                    </div>
                    <Switch id="email-promos" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MailCheck className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <Label htmlFor="email-reports">Weekly Reports</Label>
                        <p className="text-sm text-muted-foreground">
                          Receive weekly summary of your account activities
                        </p>
                      </div>
                    </div>
                    <Switch id="email-reports" defaultChecked />
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="font-medium">System Notifications</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Bell className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <Label htmlFor="push-orders">
                          Order Status Updates
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          Notifications for order processing, shipping and
                          delivery
                        </p>
                      </div>
                    </div>
                    <Switch id="push-orders" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Bell className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <Label htmlFor="push-inventory">Low Stock Alerts</Label>
                        <p className="text-sm text-muted-foreground">
                          Get notified when inventory items run low
                        </p>
                      </div>
                    </div>
                    <Switch id="push-inventory" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Bell className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <Label htmlFor="push-promos">Special Offers</Label>
                        <p className="text-sm text-muted-foreground">
                          Notifications about discounts and promotional offers
                        </p>
                      </div>
                    </div>
                    <Switch id="push-promos" />
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="font-medium">Notification Contacts</h3>
                <div className="space-y-3">
                  <div className="space-y-2">
                    <Label htmlFor="primary-email">Primary Email Address</Label>
                    <div className="flex gap-2">
                      <Input
                        id="primary-email"
                        type="email"
                        defaultValue="john.smith@starbucks.com"
                        className="flex-1"
                      />
                      <Button variant="secondary">Verify</Button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="secondary-email">
                      Secondary Email Address (Optional)
                    </Label>
                    <div className="flex gap-2">
                      <Input
                        id="secondary-email"
                        type="email"
                        defaultValue="orders@starbucks.com"
                        className="flex-1"
                      />
                      <Button variant="secondary">Verify</Button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone-notifications">
                      Phone Number for SMS Notifications
                    </Label>
                    <div className="flex gap-2">
                      <Input
                        id="phone-notifications"
                        type="tel"
                        defaultValue="+1 (206) 555-0100"
                        className="flex-1"
                      />
                      <Button variant="secondary">Verify</Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t pt-6">
              <Button className="ml-auto" onClick={handleSaveNotifications}>
                <Save className="h-4 w-4 mr-2" />
                Save Preferences
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="billing" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Billing & Payment Methods</CardTitle>
              <CardDescription>
                Manage your payment information and billing preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="font-medium">Payment Methods</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between border rounded-lg p-4">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <CreditCard className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">Corporate Credit Card</p>
                        <p className="text-sm text-muted-foreground">
                          Visa ending in 4242 • Expires 03/2025
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-destructive"
                      >
                        Remove
                      </Button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border rounded-lg p-4">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <CreditCard className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">Bank Account (ACH)</p>
                        <p className="text-sm text-muted-foreground">
                          Chase • Account ending in 7890
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-destructive"
                      >
                        Remove
                      </Button>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Payment Method
                  </Button>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="font-medium">Billing Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="billingCompanyName">
                      Billing Company Name
                    </Label>
                    <Input
                      id="billingCompanyName"
                      defaultValue="Starbucks Corporation"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="taxId">Tax ID / VAT Number</Label>
                    <Input id="taxId" defaultValue="12-3456789" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="billingAddress">Billing Address</Label>
                    <Textarea
                      id="billingAddress"
                      defaultValue="2401 Utah Avenue South, Seattle, WA 98134"
                      className="min-h-[80px]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="billingEmail">Billing Email</Label>
                    <Input
                      id="billingEmail"
                      type="email"
                      defaultValue="accounts@starbucks.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="billingPhone">Billing Phone</Label>
                    <Input
                      id="billingPhone"
                      type="tel"
                      defaultValue="+1 (206) 555-0200"
                    />
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="font-medium">Billing Preferences</h3>
                <div className="space-y-3">
                  <div className="space-y-2">
                    <Label htmlFor="billingCycle">Billing Cycle</Label>
                    <Select defaultValue="monthly">
                      <SelectTrigger id="billingCycle">
                        <SelectValue placeholder="Select billing cycle" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="weekly">Weekly</SelectItem>
                        <SelectItem value="biweekly">Bi-weekly</SelectItem>
                        <SelectItem value="monthly">Monthly</SelectItem>
                        <SelectItem value="quarterly">Quarterly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="paymentTerms">Payment Terms</Label>
                    <Select defaultValue="net30">
                      <SelectTrigger id="paymentTerms">
                        <SelectValue placeholder="Select payment terms" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="immediate">Immediate</SelectItem>
                        <SelectItem value="net15">Net 15</SelectItem>
                        <SelectItem value="net30">Net 30</SelectItem>
                        <SelectItem value="net60">Net 60</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch id="autoPayment" defaultChecked />
                    <Label htmlFor="autoPayment">
                      Enable automatic payments
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch id="paperlessBilling" defaultChecked />
                    <Label htmlFor="paperlessBilling">Paperless billing</Label>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t pt-6">
              <Button className="ml-auto" onClick={handleSavePayment}>
                <Save className="h-4 w-4 mr-2" />
                Save Payment Information
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Security Settings</CardTitle>
              <CardDescription>
                Manage your account security and privacy
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="font-medium">Password & Authentication</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between border rounded-lg p-4">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <Lock className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">Password</p>
                        <p className="text-sm text-muted-foreground">
                          Last changed 3 months ago
                        </p>
                      </div>
                    </div>
                    <Dialog
                      open={passwordDialogOpen}
                      onOpenChange={setPasswordDialogOpen}
                    >
                      <DialogTrigger asChild>
                        <Button variant="outline">Change Password</Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Change Password</DialogTitle>
                          <DialogDescription>
                            Enter your current password and a new password below
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                          <div className="space-y-2">
                            <Label htmlFor="current">Current Password</Label>
                            <Input id="current" type="password" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="new">New Password</Label>
                            <Input id="new" type="password" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="confirm">
                              Confirm New Password
                            </Label>
                            <Input id="confirm" type="password" />
                          </div>
                        </div>
                        <DialogFooter>
                          <Button
                            variant="outline"
                            onClick={() => setPasswordDialogOpen(false)}
                          >
                            Cancel
                          </Button>
                          <Button onClick={handleChangePassword}>
                            Save Changes
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>
                  <div className="flex items-center justify-between border rounded-lg p-4">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <Shield className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">Two-Factor Authentication</p>
                        <p className="text-sm text-muted-foreground">
                          Add an extra layer of security to your account
                        </p>
                      </div>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="font-medium">Session Management</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between border rounded-lg p-4">
                    <div>
                      <p className="font-medium">Active Sessions</p>
                      <p className="text-sm text-muted-foreground">
                        You're currently logged in on 2 devices
                      </p>
                    </div>
                    <Button variant="outline">Manage Sessions</Button>
                  </div>
                  <div className="flex items-center justify-between border rounded-lg p-4">
                    <div>
                      <p className="font-medium">Auto Logout</p>
                      <p className="text-sm text-muted-foreground">
                        Automatically log out after period of inactivity
                      </p>
                    </div>
                    <Select defaultValue="30">
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Select timeout" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="15">15 minutes</SelectItem>
                        <SelectItem value="30">30 minutes</SelectItem>
                        <SelectItem value="60">1 hour</SelectItem>
                        <SelectItem value="120">2 hours</SelectItem>
                        <SelectItem value="never">Never</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="font-medium">Account Controls</h3>
                <div className="space-y-3">
                  <div className="rounded-lg border border-destructive/20 p-4">
                    <div className="flex flex-col gap-2">
                      <h4 className="font-medium text-destructive flex items-center">
                        <AlertCircle className="h-4 w-4 mr-2" />
                        Delete Account
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Permanently delete your account and all associated data
                      </p>
                      <Dialog
                        open={deleteAccountDialogOpen}
                        onOpenChange={setDeleteAccountDialogOpen}
                      >
                        <DialogTrigger asChild>
                          <Button
                            variant="outline"
                            className="text-destructive border-destructive/50 w-fit mt-2"
                          >
                            Delete Account
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle className="text-destructive">
                              Delete Account
                            </DialogTitle>
                            <DialogDescription>
                              This action cannot be undone. This will
                              permanently delete your account and remove all
                              associated data from our servers.
                            </DialogDescription>
                          </DialogHeader>
                          <div className="py-4">
                            <p className="mb-4">
                              Please type{" "}
                              <span className="font-bold">DELETE</span> to
                              confirm:
                            </p>
                            <Input placeholder="Type DELETE to confirm" />
                          </div>
                          <DialogFooter>
                            <Button
                              variant="outline"
                              onClick={() => setDeleteAccountDialogOpen(false)}
                            >
                              Cancel
                            </Button>
                            <Button variant="destructive">
                              Delete Account
                            </Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border rounded-lg p-4">
                    <div>
                      <p className="font-medium">Export Account Data</p>
                      <p className="text-sm text-muted-foreground">
                        Download a copy of all your account data
                      </p>
                    </div>
                    <Button variant="outline">Export Data</Button>
                  </div>
                  <div className="flex items-center justify-between border rounded-lg p-4">
                    <div>
                      <p className="font-medium">Account Activity Log</p>
                      <p className="text-sm text-muted-foreground">
                        View a log of all account activity
                      </p>
                    </div>
                    <Button variant="outline">View Log</Button>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between border-t pt-6">
              <Button variant="outline">
                <LogOut className="h-4 w-4 mr-2" />
                Log Out of All Devices
              </Button>
              <Button>
                <Save className="h-4 w-4 mr-2" />
                Save Security Settings
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
