export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0A0A0A] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-[400px] w-[400px] rounded-full bg-orange-400/20 blur-[100px] dark:bg-orange-900/20"></div>
      </div>
      
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-8 sm:py-12">
        {children}
      </div>
    </div>
  )
}
