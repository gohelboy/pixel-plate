"use client";

import Link from "next/link";
import Image from "next/image";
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
  ClipboardList,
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
    <Card className="group flex flex-col bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 overflow-hidden hover:border-orange-300 dark:hover:border-orange-700 hover:shadow-md transition-all duration-300">
      {/* Card Header / Image */}
      <div className="relative aspect-video w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800 border-b border-zinc-100 dark:border-zinc-800">
        {menu.original_image_url ? (
          <Image
            src={menu.original_image_url}
            alt={`Catalog ${index + 1}`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex items-center justify-center w-full h-full text-zinc-300 dark:text-zinc-600">
            <ClipboardList className="h-8 w-8" />
          </div>
        )}

        <div className="absolute top-3 right-3">
          <div
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium backdrop-blur-md shadow-sm border ${status.bg} ${status.text} ${status.border} bg-opacity-90`}
          >
            <StatusIcon className="h-3.5 w-3.5" />
            {status.label}
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex-1 p-5">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-1">
            Catalog #{index + 1}
          </h3>
          <div className="flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400">
            <div className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              <span>
                {new Date(menu.created_at).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1">
              <ClipboardList className="h-3.5 w-3.5" />
              <span>{menu.itemsCount || 0} items</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-2 mt-auto">
          <Link href={`/dashboard/menu/${menu.id}`} className="flex-1">
            <Button
              variant="outline"
              size="sm"
              className="w-full border-zinc-200 dark:border-zinc-800 hover:bg-orange-50 dark:hover:bg-orange-900/20 hover:text-orange-600 dark:hover:text-orange-400 hover:border-orange-200 dark:hover:border-orange-800"
            >
              <Edit className="mr-2 h-3.5 w-3.5" />
              Edit
            </Button>
          </Link>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(menu.id)}
            disabled={isDeleting}
            className="h-9 w-9 text-zinc-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
          >
            {isDeleting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Trash2 className="h-4 w-4" />
            )}
          </Button>
        </div>

        {menu.status === "completed" && shopSlug && (
          <div className="mt-3 pt-3 border-t border-zinc-100 dark:border-zinc-800">
            <Link
              href={`/menu/${shopSlug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center text-xs font-medium text-zinc-500 hover:text-orange-600 dark:text-zinc-400 dark:hover:text-orange-400 transition-colors"
            >
              <ExternalLink className="mr-1.5 h-3 w-3" />
              View public catalog
            </Link>
          </div>
        )}
      </div>
    </Card>
  );
}
