import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { AlertCircle, Droplets, TrendingUp, CheckCircle, X } from "lucide-react";
import { useState } from "react";
import { mockData } from "@/lib/mockData";

export default function NotificationPanel() {
  const [notifications, setNotifications] = useState(mockData.notifications);

  const handleDismiss = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const handleDismissAll = () => {
    setNotifications([]);
  };

  const getIcon = (type) => {
    switch(type) {
      case "alert":
        return <AlertCircle className="h-5 w-5 text-destructive" />;
      case "usage":
        return <Droplets className="h-5 w-5 text-primary" />;
      case "trend":
        return <TrendingUp className="h-5 w-5 text-warning" />;
      case "success":
        return <CheckCircle className="h-5 w-5 text-success" />;
      default:
        return <AlertCircle className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getTimeAgo = (timestamp) => {
    const now = new Date();
    const past = new Date(timestamp);
    const diffInMinutes = Math.floor((now - past) / 1000 / 60);
    
    if (diffInMinutes < 1) return "Just now";
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Notifications</h2>
          <p className="text-sm text-muted-foreground mt-1">
            {notifications.length} unread notifications
          </p>
        </div>
        {notifications.length > 0 && (
          <Button variant="ghost" size="sm" onClick={handleDismissAll}>
            Clear all
          </Button>
        )}
      </div>

      <Separator className="mb-4" />

      <ScrollArea className="flex-1 -mx-6 px-6">
        {notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <CheckCircle className="h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No new notifications</p>
          </div>
        ) : (
          <div className="space-y-4">
            {notifications.map((notification, index) => (
              <div key={notification.id}>
                <div className="flex gap-4 group">
                  <div className="flex-shrink-0 mt-1">
                    {getIcon(notification.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <p className="font-semibold text-foreground text-sm">
                        {notification.title}
                      </p>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => handleDismiss(notification.id)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      {notification.message}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">
                        {getTimeAgo(notification.timestamp)}
                      </span>
                      {!notification.read && (
                        <Badge variant="secondary" className="h-5 text-xs">New</Badge>
                      )}
                    </div>
                  </div>
                </div>
                {index < notifications.length - 1 && <Separator className="my-4" />}
              </div>
            ))}
          </div>
        )}
      </ScrollArea>
    </div>
  );
}