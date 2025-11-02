import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import WaterUsageChart from "@/components/charts/WaterUsageChart";
import UsageComparisonChart from "@/components/charts/UsageComparisonChart";
import HouseholdUsageChart from "@/components/charts/HouseholdUsageChart";
import { Droplets, TrendingDown, TrendingUp, AlertCircle, Home, Users, CalendarDays } from "lucide-react";
import { mockData } from "@/lib/mockData";

export default function Dashboard() {
  const navigate = useNavigate();
  const [timeRange, setTimeRange] = useState("week");
  
  const stats = mockData.dashboardStats;
  const households = mockData.households;

  return (
    <Layout>
      <div className="space-y-8 animate-fade-in-up">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">Water Usage Dashboard</h1>
          <p className="text-muted-foreground text-lg">Track and manage neighborhood water consumption</p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card className="transition-interactive border-border hover:shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Usage</CardTitle>
              <Droplets className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{stats.totalUsage.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground mt-1">Liters this month</p>
              <div className="flex items-center mt-3">
                {stats.usageChange > 0 ? (
                  <TrendingUp className="h-4 w-4 text-destructive mr-1" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-success mr-1" />
                )}
                <span className={`text-sm font-medium ${
                  stats.usageChange > 0 ? "text-destructive" : "text-success"
                }`}>
                  {Math.abs(stats.usageChange)}% from last month
                </span>
              </div>
            </CardContent>
          </Card>

          <Card className="transition-interactive border-border hover:shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Households</CardTitle>
              <Home className="h-5 w-5 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{stats.activeHouseholds}</div>
              <p className="text-xs text-muted-foreground mt-1">Of {stats.totalHouseholds} total</p>
              <Progress value={(stats.activeHouseholds / stats.totalHouseholds) * 100} className="mt-3" />
            </CardContent>
          </Card>

          <Card className="transition-interactive border-border hover:shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg per Household</CardTitle>
              <Users className="h-5 w-5 text-chart-2" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{stats.averagePerHousehold.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground mt-1">Liters per month</p>
              <Badge variant="secondary" className="mt-3">Normal Range</Badge>
            </CardContent>
          </Card>

          <Card className="transition-interactive border-border hover:shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">High Usage Alerts</CardTitle>
              <AlertCircle className="h-5 w-5 text-warning" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{stats.alerts}</div>
              <p className="text-xs text-muted-foreground mt-1">Require attention</p>
              <Button variant="link" className="mt-3 p-0 h-auto text-primary" onClick={() => navigate('/bills')}>
                View Details →
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <Tabs value={timeRange} onValueChange={setTimeRange} className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Usage Analytics</h2>
              <p className="text-muted-foreground">Visualize water consumption patterns</p>
            </div>
            <TabsList>
              <TabsTrigger value="week">Week</TabsTrigger>
              <TabsTrigger value="month">Month</TabsTrigger>
              <TabsTrigger value="year">Year</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value={timeRange} className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Water Usage Trend</CardTitle>
                  <CardDescription>Daily consumption over time</CardDescription>
                </CardHeader>
                <CardContent className="pt-2">
                  <WaterUsageChart timeRange={timeRange} />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Usage Comparison</CardTitle>
                  <CardDescription>Current vs previous period</CardDescription>
                </CardHeader>
                <CardContent className="pt-2">
                  <UsageComparisonChart timeRange={timeRange} />
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Household Distribution</CardTitle>
                <CardDescription>Water usage by household</CardDescription>
              </CardHeader>
              <CardContent className="pt-2">
                <HouseholdUsageChart />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Households List */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest water usage by household</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {households.slice(0, 6).map((household) => (
                <div
                  key={household.id}
                  className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer"
                  onClick={() => navigate(`/household/${household.id}`)}
                >
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-gradient-primary flex items-center justify-center">
                      <Home className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{household.name}</p>
                      <p className="text-sm text-muted-foreground">{household.address}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg text-foreground">{household.currentUsage.toLocaleString()}L</p>
                    <div className="flex items-center gap-1 mt-1">
                      {household.trend === "up" ? (
                        <TrendingUp className="h-4 w-4 text-destructive" />
                      ) : (
                        <TrendingDown className="h-4 w-4 text-success" />
                      )}
                      <span className={`text-sm ${
                        household.trend === "up" ? "text-destructive" : "text-success"
                      }`}>
                        {household.changePercent}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-6" onClick={() => navigate('/bills')}>
              View All Households
            </Button>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}