export default function Container({ className = "", children }) {
  return (
    <div
      className={`mx-auto w-full max-w-[1640px] px-4 sm:px-6 lg:px-10 xl:px-12 ${className}`}
    >
      {children}
    </div>
  );
}
