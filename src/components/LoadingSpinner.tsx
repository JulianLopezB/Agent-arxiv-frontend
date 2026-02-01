const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center py-8">
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-neutral-300 border-t-blue-600" />
    </div>
  );
};

export default LoadingSpinner;
