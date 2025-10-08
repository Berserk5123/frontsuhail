import Header from "@/components/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MaterialLogForm } from "./material-log-form";

export default function MaterialLogPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8 md:py-12">
          <div className="max-w-3xl mx-auto">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline text-3xl tracking-tight">
                  Material Log
                </CardTitle>
                <p className="text-muted-foreground pt-2">
                  Log all incoming and outgoing materials to track usage and sustainability.
                </p>
              </CardHeader>
              <CardContent>
                <MaterialLogForm />
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </>
  );
}
