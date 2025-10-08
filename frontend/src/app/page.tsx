import Header from "@/components/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IncidentForm } from "./incident-form";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8 md:py-12">
          <div className="max-w-3xl mx-auto">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline text-3xl tracking-tight">
                  Incident & Safety Log
                </CardTitle>
                <p className="text-muted-foreground pt-2">
                  Report any on-site incidents to help us maintain a safe and sustainable environment.
                </p>
              </CardHeader>
              <CardContent>
                <IncidentForm />
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </>
  );
}
