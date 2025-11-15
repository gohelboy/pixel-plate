"use client";

import { useState } from "react";
import { Copy, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function CopyButton({ text, className, size = "sm" }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success("Copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Error copying:", error);
      toast.error("Failed to copy");
    }
  };

  return (
    <Button
      variant="ghost"
      size={size}
      onClick={handleCopy}
      className={`h-7 w-7 p-0 hover:bg-orange-50 dark:hover:bg-orange-950/30 ${
        className || ""
      }`}
      title="Copy to clipboard"
    >
      {copied ? (
        <CheckCircle2 className="h-3.5 w-3.5 text-green-600 dark:text-green-500" />
      ) : (
        <Copy className="h-3.5 w-3.5 text-[#6B6B6B] dark:text-[#A3A3A3] hover:text-orange-600 dark:hover:text-orange-500" />
      )}
    </Button>
  );
}
