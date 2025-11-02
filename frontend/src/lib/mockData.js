// Mock data for Water Usage Tracking System

export const mockData = {
  // Dashboard Statistics
  dashboardStats: {
    totalUsage: 1847500,
    usageChange: -8.5,
    activeHouseholds: 48,
    totalHouseholds: 50,
    averagePerHousehold: 38490,
    alerts: 5,
  },

  // Billing Statistics
  billingStats: {
    totalRevenue: 45820,
    pending: 12450,
    pendingCount: 8,
    overdue: 3200,
    overdueCount: 3,
  },

  // Households Data
  households: [
    { 
      id: "1", 
      name: "Johnson Family", 
      address: "123 Oak Street", 
      currentUsage: 42500, 
      trend: "up", 
      changePercent: 12,
      residents: 4,
      type: "Residential",
      status: "active"
    },
    { 
      id: "2", 
      name: "Smith Residence", 
      address: "456 Maple Avenue", 
      currentUsage: 38200, 
      trend: "down", 
      changePercent: 5,
      residents: 3,
      type: "Residential",
      status: "active"
    },
    { 
      id: "3", 
      name: "Williams Home", 
      address: "789 Pine Road", 
      currentUsage: 45800, 
      trend: "up", 
      changePercent: 18,
      residents: 5,
      type: "Residential",
      status: "active"
    },
    { 
      id: "4", 
      name: "Brown Family", 
      address: "321 Elm Street", 
      currentUsage: 35600, 
      trend: "down", 
      changePercent: 3,
      residents: 3,
      type: "Residential",
      status: "active"
    },
    { 
      id: "5", 
      name: "Davis Household", 
      address: "654 Birch Lane", 
      currentUsage: 41200, 
      trend: "up", 
      changePercent: 8,
      residents: 4,
      type: "Residential",
      status: "active"
    },
    { 
      id: "6", 
      name: "Miller Residence", 
      address: "987 Cedar Court", 
      currentUsage: 33500, 
      trend: "down", 
      changePercent: 10,
      residents: 2,
      type: "Residential",
      status: "active"
    },
    { 
      id: "7", 
      name: "Wilson Home", 
      address: "147 Spruce Way", 
      currentUsage: 39800, 
      trend: "up", 
      changePercent: 6,
      residents: 4,
      type: "Residential",
      status: "active"
    },
    { 
      id: "8", 
      name: "Moore Family", 
      address: "258 Walnut Drive", 
      currentUsage: 44100, 
      trend: "down", 
      changePercent: 2,
      residents: 5,
      type: "Residential",
      status: "active"
    },
    { 
      id: "9", 
      name: "Taylor Household", 
      address: "369 Hickory Path", 
      currentUsage: 36700, 
      trend: "up", 
      changePercent: 15,
      residents: 3,
      type: "Residential",
      status: "active"
    },
    { 
      id: "10", 
      name: "Anderson Home", 
      address: "741 Poplar Street", 
      currentUsage: 40500, 
      trend: "down", 
      changePercent: 7,
      residents: 4,
      type: "Residential",
      status: "active"
    },
  ],

  // Bills Data
  bills: [
    {
      id: "bill-1",
      householdId: "1",
      householdName: "Johnson Family",
      address: "123 Oak Street",
      period: "Dec 2024",
      usage: 42500,
      amount: 920,
      status: "pending",
      dueDate: "Jan 15, 2025"
    },
    {
      id: "bill-2",
      householdId: "2",
      householdName: "Smith Residence",
      address: "456 Maple Avenue",
      period: "Dec 2024",
      usage: 38200,
      amount: 842,
      status: "paid",
      dueDate: "Jan 15, 2025"
    },
    {
      id: "bill-3",
      householdId: "3",
      householdName: "Williams Home",
      address: "789 Pine Road",
      period: "Dec 2024",
      usage: 45800,
      amount: 995,
      status: "overdue",
      dueDate: "Jan 15, 2025"
    },
    {
      id: "bill-4",
      householdId: "4",
      householdName: "Brown Family",
      address: "321 Elm Street",
      period: "Dec 2024",
      usage: 35600,
      amount: 785,
      status: "paid",
      dueDate: "Jan 15, 2025"
    },
    {
      id: "bill-5",
      householdId: "5",
      householdName: "Davis Household",
      address: "654 Birch Lane",
      period: "Dec 2024",
      usage: 41200,
      amount: 898,
      status: "pending",
      dueDate: "Jan 15, 2025"
    },
    {
      id: "bill-6",
      householdId: "6",
      householdName: "Miller Residence",
      address: "987 Cedar Court",
      period: "Dec 2024",
      usage: 33500,
      amount: 745,
      status: "paid",
      dueDate: "Jan 15, 2025"
    },
    {
      id: "bill-7",
      householdId: "7",
      householdName: "Wilson Home",
      address: "147 Spruce Way",
      period: "Dec 2024",
      usage: 39800,
      amount: 865,
      status: "pending",
      dueDate: "Jan 15, 2025"
    },
    {
      id: "bill-8",
      householdId: "8",
      householdName: "Moore Family",
      address: "258 Walnut Drive",
      period: "Dec 2024",
      usage: 44100,
      amount: 958,
      status: "paid",
      dueDate: "Jan 15, 2025"
    },
    {
      id: "bill-9",
      householdId: "9",
      householdName: "Taylor Household",
      address: "369 Hickory Path",
      period: "Dec 2024",
      usage: 36700,
      amount: 805,
      status: "overdue",
      dueDate: "Jan 15, 2025"
    },
    {
      id: "bill-10",
      householdId: "10",
      householdName: "Anderson Home",
      address: "741 Poplar Street",
      period: "Dec 2024",
      usage: 40500,
      amount: 882,
      status: "paid",
      dueDate: "Jan 15, 2025"
    },
    {
      id: "bill-11",
      householdId: "1",
      householdName: "Johnson Family",
      address: "123 Oak Street",
      period: "Nov 2024",
      usage: 38000,
      amount: 845,
      status: "paid",
      dueDate: "Dec 15, 2024"
    },
    {
      id: "bill-12",
      householdId: "1",
      householdName: "Johnson Family",
      address: "123 Oak Street",
      period: "Oct 2024",
      usage: 36500,
      amount: 812,
      status: "paid",
      dueDate: "Nov 15, 2024"
    },
  ],

  // Notifications
  notifications: [
    {
      id: "notif-1",
      type: "alert",
      title: "High Usage Alert",
      message: "Johnson Family exceeded 40,000L threshold this month",
      timestamp: new Date(Date.now() - 30 * 60000).toISOString(),
      read: false
    },
    {
      id: "notif-2",
      type: "usage",
      title: "Monthly Report Ready",
      message: "December 2024 water usage report is now available",
      timestamp: new Date(Date.now() - 2 * 3600000).toISOString(),
      read: false
    },
    {
      id: "notif-3",
      type: "trend",
      title: "Usage Increase Detected",
      message: "Williams Home usage increased 18% from last month",
      timestamp: new Date(Date.now() - 5 * 3600000).toISOString(),
      read: false
    },
    {
      id: "notif-4",
      type: "success",
      title: "Payment Received",
      message: "Smith Residence payment processed successfully",
      timestamp: new Date(Date.now() - 24 * 3600000).toISOString(),
      read: true
    },
    {
      id: "notif-5",
      type: "alert",
      title: "Overdue Payment",
      message: "Taylor Household has an overdue bill of $805",
      timestamp: new Date(Date.now() - 48 * 3600000).toISOString(),
      read: false
    },
  ],

  // Usage Data Generator
  getUsageData: (timeRange) => {
    if (timeRange === "week") {
      return [
        { date: "Mon", usage: 58500 },
        { date: "Tue", usage: 62300 },
        { date: "Wed", usage: 59800 },
        { date: "Thu", usage: 65200 },
        { date: "Fri", usage: 61400 },
        { date: "Sat", usage: 72500 },
        { date: "Sun", usage: 68200 },
      ];
    } else if (timeRange === "month") {
      return [
        { date: "Week 1", usage: 425000 },
        { date: "Week 2", usage: 438000 },
        { date: "Week 3", usage: 455000 },
        { date: "Week 4", usage: 465000 },
      ];
    } else {
      return [
        { date: "Jan", usage: 1650000 },
        { date: "Feb", usage: 1580000 },
        { date: "Mar", usage: 1720000 },
        { date: "Apr", usage: 1820000 },
        { date: "May", usage: 1950000 },
        { date: "Jun", usage: 2050000 },
        { date: "Jul", usage: 2150000 },
        { date: "Aug", usage: 2100000 },
        { date: "Sep", usage: 1980000 },
        { date: "Oct", usage: 1850000 },
        { date: "Nov", usage: 1780000 },
        { date: "Dec", usage: 1850000 },
      ];
    }
  },

  // Comparison Data Generator
  getComparisonData: (timeRange) => {
    if (timeRange === "week") {
      return [
        { period: "Mon", current: 58500, previous: 55200 },
        { period: "Tue", current: 62300, previous: 59800 },
        { period: "Wed", current: 59800, previous: 62100 },
        { period: "Thu", current: 65200, previous: 61500 },
        { period: "Fri", current: 61400, previous: 63200 },
        { period: "Sat", current: 72500, previous: 78500 },
        { period: "Sun", current: 68200, previous: 71200 },
      ];
    } else if (timeRange === "month") {
      return [
        { period: "Week 1", current: 425000, previous: 438000 },
        { period: "Week 2", current: 438000, previous: 455000 },
        { period: "Week 3", current: 455000, previous: 462000 },
        { period: "Week 4", current: 465000, previous: 475000 },
      ];
    } else {
      return [
        { period: "Jan", current: 1650000, previous: 1720000 },
        { period: "Feb", current: 1580000, previous: 1650000 },
        { period: "Mar", current: 1720000, previous: 1780000 },
        { period: "Apr", current: 1820000, previous: 1850000 },
        { period: "May", current: 1950000, previous: 2020000 },
        { period: "Jun", current: 2050000, previous: 2150000 },
        { period: "Jul", current: 2150000, previous: 2250000 },
        { period: "Aug", current: 2100000, previous: 2180000 },
        { period: "Sep", current: 1980000, previous: 2050000 },
        { period: "Oct", current: 1850000, previous: 1920000 },
        { period: "Nov", current: 1780000, previous: 1850000 },
        { period: "Dec", current: 1850000, previous: 1950000 },
      ];
    }
  },

  // Household History Generator
  getHouseholdHistory: (householdId) => {
    return [
      { month: "Jan '24", usage: 35200 },
      { month: "Feb '24", usage: 33800 },
      { month: "Mar '24", usage: 36500 },
      { month: "Apr '24", usage: 38200 },
      { month: "May '24", usage: 40500 },
      { month: "Jun '24", usage: 42800 },
      { month: "Jul '24", usage: 44200 },
      { month: "Aug '24", usage: 43500 },
      { month: "Sep '24", usage: 41200 },
      { month: "Oct '24", usage: 38900 },
      { month: "Nov '24", usage: 37500 },
      { month: "Dec '24", usage: 42500 },
    ];
  },
};
