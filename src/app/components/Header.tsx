export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#1f3d89]/10 bg-white/80 dark:bg-[#13161f]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1f3d89] text-white">
            <span className="material-symbols-outlined text-2xl">monitoring</span>
          </div>
          <div>
            <h2 className="text-lg font-bold leading-tight tracking-tight text-[#1f3d89]">StressMonitor</h2>
            <p className="text-[10px] font-medium uppercase tracking-widest text-slate-500">System v2.0.4</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#1f3d89]/10 text-[#1f3d89] hover:bg-[#1f3d89]/20 transition-colors">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-2 right-2 flex h-2 w-2 rounded-full bg-red-500"></span>
          </button>
          <button className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1f3d89]/10 text-[#1f3d89] hover:bg-[#1f3d89]/20 transition-colors">
            <span className="material-symbols-outlined">settings</span>
          </button>
          <div 
            className="ml-2 h-10 w-10 rounded-full border-2 border-[#1f3d89]/20 bg-cover bg-center" 
            style={{
              backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAp6NEuOBVGxG7ctKN7p9vOExlsQHEqgVSENBVLaB3vcsnnwitwhpzt7BgQeRBPfAvAIHtoCrNzBJ48u9AKGZPIOpf7IL8QqcRTmyhoqWnsUsVRBobk3pOGRe18v6EcnSiEtzs2atFxXdv3p6X6qcoOhKlTUGiqE0yMZLVwz6k-VBe_9tjoigCBmK0zE6KVHHRUYIkiysLf7YRkebfuwq3jy8gMbfRvt69JKiD30YiJtAQzX-PkMZyj44ypZ2hO44pN--KIDkJxXgU')"
            }}
            role="img"
            aria-label="User profile avatar circle"
          />
        </div>
      </div>
    </header>
  );
}
