import ApplicationForm from "./application-form";

export default function ApplyPage() {
  return (
    <div className="container py-12">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold">Join Our Team</h1>
          <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
            Ready to hit the road with the best? Fill out the form below to apply.
            We're excited to welcome new drivers to our family.
          </p>
        </div>
        <ApplicationForm />
      </div>
    </div>
  );
}
