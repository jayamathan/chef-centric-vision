import { cn } from "@/lib/utils";

interface StatusIndicatorProps {
  status: "success" | "warning" | "danger" | "info" | "pending";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function StatusIndicator({ status, size = "md", className }: StatusIndicatorProps) {
  const sizeClasses = {
    sm: "w-2 h-2",
    md: "w-3 h-3",
    lg: "w-4 h-4"
  };

  const statusClasses = {
    success: "bg-success",
    warning: "bg-warning", 
    danger: "bg-destructive",
    info: "bg-info",
    pending: "bg-muted-foreground"
  };

  return (
    <div 
      className={cn(
        "rounded-full",
        sizeClasses[size],
        statusClasses[status],
        className
      )}
    />
  );
}