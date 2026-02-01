const ErrorMessage = ({ error, onRetry }: { error: Error; onRetry?: () => void }) => {
  return (
    <div className="rounded-lg border border-red-100 bg-red-50 p-4 text-sm text-red-700">
      <p>{error.message}</p>
      {onRetry && (
        <button onClick={onRetry} className="mt-2 underline">
          Try again
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
