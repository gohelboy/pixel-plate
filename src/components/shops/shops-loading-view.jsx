import { Loader2 } from "lucide-react";

export function ShopsLoadingView() {
  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0A0A0A] flex items-center justify-center">
      <div className="text-center">
        <Loader2 className="h-12 w-12 animate-spin text-orange-500 mx-auto mb-4" />
        <p className="text-[#4A4A4A] dark:text-[#D4D4D4] text-lg font-medium">
          Curating best places...
        </p>
      </div>
    </div>
  );
}
