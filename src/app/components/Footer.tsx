export function Footer() {
  return (
    <footer className="mt-12 border-t border-[#1f3d89]/10 py-8 bg-white dark:bg-[#13161f]">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-sm text-slate-400">
          © 2024 ExamAnxiety AI Research Lab. All bio-metrics are processed locally and securely.
        </p>
        <div className="mt-4 flex justify-center gap-6">
          <a className="text-xs font-medium text-[#1f3d89] hover:underline" href="#">
            Privacy Policy
          </a>
          <a className="text-xs font-medium text-[#1f3d89] hover:underline" href="#">
            Device Settings
          </a>
          <a className="text-xs font-medium text-[#1f3d89] hover:underline" href="#">
            Contact Support
          </a>
        </div>
      </div>
    </footer>
  );
}
