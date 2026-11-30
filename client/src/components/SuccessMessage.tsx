interface SuccessMessageProps {
  message: string;
}

export default function SuccessMessage({ message }: SuccessMessageProps) {
  if (!message) {
    return null;
  }

  return (
    <div className="alert alert-success" role="status">
      {message}
    </div>
  );
}
