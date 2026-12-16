import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileOutput, Building, GraduationCap, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function QuickReports() {
  return (
    <Card className="curve-medium shadow-soft border-0">
      <CardHeader>
        <CardTitle className="text-xl font-semibold flex items-center gap-2">
          <FileOutput className="h-5 w-5" />
          Quick Reports
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* NAAC Report */}
          <div className="p-4 rounded-xl border border-border transition-smooth hover:shadow-soft">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg gradient-primary">
                <Building className="h-4 w-4 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">NAAC Report</h3>
                <p className="text-sm text-muted-foreground">Accreditation report</p>
              </div>
            </div>
            <Button asChild size="sm" className="w-full curve-soft gradient-primary text-white"><Link to="/reports">Generate PDF</Link></Button>
          </div>

          {/* HOD Report */}
          <div className="p-4 rounded-xl border border-border transition-smooth hover:shadow-soft">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg gradient-success">
                <GraduationCap className="h-4 w-4 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">HOD Report</h3>
                <p className="text-sm text-muted-foreground">Department summary</p>
              </div>
            </div>
            <Button asChild size="sm" className="w-full curve-soft gradient-success text-white"><Link to="/reports">Generate PDF</Link></Button>
          </div>
        </div>

        {/* View All Reports Link */}
        <Link to="/reports">
          <Button variant="ghost" className="w-full curve-soft text-primary hover:bg-primary/10">
            View All Report Options
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}