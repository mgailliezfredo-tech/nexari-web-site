export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4 pt-20">
      <div className="w-full max-w-[420px]">{children}</div>
    </div>
  );
}
