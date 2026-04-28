/**
 * Reusable loading spinner / screen
 */
export function LoadingScreen({ message = "Loading..." }) {
  return (
    <div className="loading-screen">
      <div className="spinner" />
      <p>{message}</p>
    </div>
  );
}

export function InlineLoading({ size = "1.6rem" }) {
  return <div className="spinner" style={{ width: size, height: size }} />;
}

