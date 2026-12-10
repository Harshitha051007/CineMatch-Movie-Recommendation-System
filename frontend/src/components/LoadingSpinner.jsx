export default function LoadingSpinner() {
  return (
    <div className="flex justify-center py-20">
      <div className="w-12 h-12 border-4 border-white/10 border-t-accent rounded-full animate-spin" />
    </div>
  );
}
