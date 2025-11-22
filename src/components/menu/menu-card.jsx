"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Loader2,
  Edit,
  Trash2,
  ExternalLink,
  CheckCircle2,
  Clock,
  AlertCircle,
  Utensils,
  Calendar,
} from "lucide-react";

const statusConfig = {
  completed: {
    icon: CheckCircle2,
    bg: "bg-green-100 dark:bg-green-900/30",
    text: "text-green-700 dark:text-green-400",
    border: "border-green-200 dark:border-green-800",
    label: "Completed",
  },
  processing: {
    icon: Clock,
    bg: "bg-yellow-100 dark:bg-yellow-900/30",
    text: "text-yellow-700 dark:text-yellow-400",
    border: "border-yellow-200 dark:border-yellow-800",
    label: "Processing",
  },
  failed: {
    icon: AlertCircle,
    bg: "bg-red-100 dark:bg-red-900/30",
    text: "text-red-700 dark:text-red-400",
    border: "border-red-200 dark:border-red-800",
    label: "Failed",
  },
};

export function MenuCard({ menu, index, shopSlug, onDelete, isDeleting }) {
  const status = statusConfig[menu.status] || statusConfig.processing;
  const StatusIcon = status.icon;

  return (
    <Card className="p-4 sm:p-6 bg-white dark:bg-zinc-900 border border-orange-200/50 dark:border-orange-900/30 hover:border-orange-300 dark:hover:border-orange-700 hover:shadow-lg transition-all">
      <div className="flex flex-col lg:flex-row gap-4 lg:items-center">
        {/* Menu Image Preview */}
        {menu.original_image_url && (
          <div className="lg:w-32 lg:h-32 w-full h-48 rounded-xl overflow-hidden border border-orange-200/50 dark:border-orange-900/30 shrink-0">
            <img
              src={menu.original_image_url}
              alt={`Menu ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Menu Info */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h3 className="text-lg sm:text-xl font-semibold text-[#2C2C2C] dark:text-[#FAF8F3]">
                  Menu #{index + 1}
                </h3>
                <div
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${status.bg} ${status.text} ${status.border}`}
                >
                  <StatusIcon className="h-3.5 w-3.5" />
                  {status.label}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm text-[#4A4A4A] dark:text-[#D4D4D4]">
                <div className="flex items-center gap-1.5">
                  <Utensils className="h-4 w-4" />
                  <span className="font-medium">{menu.itemsCount || 0}</span>
                  <span>items</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  <span>
                    {new Date(menu.created_at).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <Link href={`/dashboard/menu/${menu.id}`}>
              <Button
                variant="outline"
                size="sm"
                className="border-orange-300 dark:border-orange-700 hover:bg-orange-50 dark:hover:bg-orange-950/30"
              >
                <Edit className="mr-2 h-4 w-4" />
                Manage Items
              </Button>
            </Link>
            {menu.status === "completed" && shopSlug && (
              <Link
                href={`/menu/${shopSlug}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="outline"
                  size="sm"
                  className="border-orange-300 dark:border-orange-700 hover:bg-orange-50 dark:hover:bg-orange-950/30"
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  View Public
                </Button>
              </Link>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={() => onDelete(menu.id)}
              disabled={isDeleting}
              className="border-red-300 dark:border-red-700 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 disabled:opacity-50"
            >
              {isDeleting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
