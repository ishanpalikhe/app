import { useParams, useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import HouseholdUsageTrendChart from "@/components/charts/HouseholdUsageTrendChart";
import { ArrowLeft, Home, Droplets, TrendingUp, TrendingDown, Calendar, DollarSign, Users } from "lucide-react";
import { mockData } from "@/lib/mockData";

export default function HouseholdDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const household = mockData.households.find(h => h.id === id) || mockData.households[0];
  const bills = mockData.bills.filter(b => b.householdId === id);

  return (
    <Layout>
      <div className="space-y-8 animate-fade-in-up">
        {/* Back Button */}
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>

        {/* Header */}
        <div className="flex items-start justify-between flex-wrap gap-6">
          <div className="flex items-center gap-6">
            <div className="h-20 w-20 rounded-2xl bg-gradient-primary flex items-center justify-center">
              <Home className="h-10 w-10 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">{household.name}</h1>
              <p className="text-muted-foreground text-lg">{household.address}</p>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="secondary">{household.type}</Badge>
                <Badge variant={household.status === "active" ? "default" : "secondary"}>
                  {household.status}
                </Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card className="transition-interactive">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Current Month</CardTitle>
              <Droplets className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{household.currentUsage.toLocaleString()}L</div>
              <div className="flex items-center mt-2">
                {household.trend === "up" ? (
                  <TrendingUp className="h-4 w-4 text-destructive mr-1" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-success mr-1" />
                )}
                <span className={`text-sm ${
                  household.trend === "up" ? "text-destructive" : "text-success"
                }`}>
                  {household.changePercent}% from last month
                </span>
              </div>
            </CardContent>
          </Card>

          <Card className="transition-interactive">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Daily</CardTitle>
              <Droplets className="h-5 w-5 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{Math.round(household.currentUsage / 30).toLocaleString()}L</div>
              <p className="text-xs text-muted-foreground mt-2">Per day this month</p>
            </CardContent>
          </Card>

          <Card className="transition-interactive">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Residents</CardTitle>
              <Users className="h-5 w-5 text-chart-2" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{household.residents}</div>
              <p className="text-xs text-muted-foreground mt-2">People in household</p>
            </CardContent>
          </Card>

          <Card className="transition-interactive">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Per Capita</CardTitle>
              <Users className="h-5 w-5 text-chart-3" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{Math.round(household.currentUsage / household.residents).toLocaleString()}L</div>
              <p className="text-xs text-muted-foreground mt-2">Per person this month</p>
            </CardContent>
          </Card>
        </div>

        {/* Usage Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Usage History</CardTitle>
            <CardDescription>Water consumption over the last 12 months</CardDescription>
          </CardHeader>
          <CardContent className="pt-2">
            <HouseholdUsageTrendChart householdId={id} />
          </CardContent>
        </Card>

        {/* Billing History */}
        <Card>
          <CardHeader>
            <CardTitle>Billing History</CardTitle>
            <CardDescription>Payment records and invoices</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {bills.map((bill, index) => (
                <div key={bill.id}>
                  <div className="flex items-center justify-between py-4">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center">
                        <DollarSign className="h-6 w-6 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{bill.period}</p>
                        <p className="text-sm text-muted-foreground">{bill.usage.toLocaleString()}L used</p>
                      </div>
                    </div>
                    <div className="text-right flex items-center gap-4">
                      <div>
                        <p className="font-bold text-lg text-foreground">${bill.amount}</p>
                        <p className="text-sm text-muted-foreground">Due: {bill.dueDate}</p>
                      </div>
                      <Badge variant={bill.status === "paid" ? "default" : bill.status === "overdue" ? "destructive" : "secondary"}>
                        {bill.status.charAt(0).toUpperCase() + bill.status.slice(1)}
                      </Badge>
                    </div>
                  </div>
                  {index < bills.length - 1 && <Separator />}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}