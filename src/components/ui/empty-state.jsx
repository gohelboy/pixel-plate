import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
  iconClassName,
}) {
  return (
    <Card
      className={cn(
        "flex flex-col items-center justify-center p-8 sm:p-12 text-center bg-white dark:bg-zinc-900 border border-orange-200/50 dark:border-orange-900/30",
        className
      )}
    >
      {Icon && (
        <div
          className={cn(
            "mb-4 rounded-full bg-orange-100 dark:bg-orange-900/30 p-4",
            iconClassName
          )}
        >
          <Icon className="h-8 w-8 text-orange-500" />
        </div>
      )}
      <h3 className="text-lg sm:text-xl font-semibold mb-2 text-[#2C2C2C] dark:text-[#FAF8F3]">
        {title}
      </h3>
      {description && (
        <p className="text-sm sm:text-base text-[#4A4A4A] dark:text-[#D4D4D4] max-w-sm mx-auto mb-6">
          {description}
        </p>
      )}
      {action && <div className="mt-2">{action}</div>}
    </Card>
  );
}
