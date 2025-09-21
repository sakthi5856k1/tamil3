import StatusChecker from "./status-checker";

export default function StatusPage() {
  return (
    <div className="container py-12">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold">Application Status</h1>
          <p className="text-muted-foreground mt-3">
            Enter the application ID you received upon submission to check the current status of your application.
          </p>
        </div>
        <StatusChecker />
      </div>
    </div>
  );
}
