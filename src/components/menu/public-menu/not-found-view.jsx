import { Utensils } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function PublicMenuNotFoundView({ message }) {
  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0A0A0A] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]" />
      <Card className="relative p-8 sm:p-12 text-center bg-white dark:bg-zinc-900 border border-orange-200/50 dark:border-orange-900/30 max-w-md shadow-xl">
        <div className="w-20 h-20 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
          <Utensils className="h-10 w-10 text-orange-500" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold mb-3 text-[#2C2C2C] dark:text-[#FAF8F3]">
          Menu Not Found
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 mb-6">
          {message ||
            "The menu you are looking for is not available or has been removed."}
        </p>
        <Link href="/shops">
          <Button className="rounded-full bg-orange-500 hover:bg-orange-600">
            Browse Other Restaurants
          </Button>
        </Link>
      </Card>
    </div>
  );
}
