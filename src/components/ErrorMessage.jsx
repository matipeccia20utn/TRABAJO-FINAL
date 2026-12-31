const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="state state--error" role="alert">
      <p>{message}</p>
      {onRetry && <button className="btn" onClick={onRetry}>Reintentar</button>}
    </div>
  );
};

export { ErrorMessage };