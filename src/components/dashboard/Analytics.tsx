import React, { useState } from "react";
import jsPDF from "jspdf";

interface ReportData {
  department: string;
  verifiedActivities: number;
  internships: number;
  attendanceAbove75: number;
}

const sampleData: ReportData[] = [
  { department: "Computer Science", verifiedActivities: 120, internships: 40, attendanceAbove75: 85 },
  { department: "Electronics", verifiedActivities: 90, internships: 25, attendanceAbove75: 78 },
  { department: "Mechanical", verifiedActivities: 100, internships: 30, attendanceAbove75: 82 },
];

const Analytics: React.FC = () => {
  const [data] = useState<ReportData[]>(sampleData);

  // Export PDF
  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Analytics Report", 20, 20);
    let y = 40;
    data.forEach((d) => {
      doc.text(
        `${d.department} - Verified: ${d.verifiedActivities}, Internships: ${d.internships}, Attendance >75%: ${d.attendanceAbove75}%`,
        20,
        y
      );
      y += 10;
    });
    doc.save("analytics_report.pdf");
  };

  // Export XML (Google Sheet style)
  const exportXML = () => {
    let xml = `<?xml version="1.0"?>\n<Workbook>\n`;
    data.forEach((d) => {
      xml += `  <Row>\n`;
      xml += `    <Cell>${d.department}</Cell>\n`;
      xml += `    <Cell>${d.verifiedActivities}</Cell>\n`;
      xml += `    <Cell>${d.internships}</Cell>\n`;
      xml += `    <Cell>${d.attendanceAbove75}%</Cell>\n`;
      xml += `  </Row>\n`;
    });
    xml += `</Workbook>`;
    const blob = new Blob([xml], { type: "application/xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "analytics_report.xml";
    a.click();
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Analytics & Reports</h1>

      <div className="overflow-x-auto bg-white rounded-lg shadow p-4">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3">Department</th>
              <th className="p-3">Verified Activities</th>
              <th className="p-3">Internships</th>
              <th className="p-3">Attendance 75%</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, idx) => (
              <tr key={idx} className="border-b hover:bg-gray-50">
                <td className="p-3">{row.department}</td>
                <td className="p-3">{row.verifiedActivities}</td>
                <td className="p-3">{row.internships}</td>
                <td className="p-3">{row.attendanceAbove75}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex gap-4 mt-6">
        <button
          onClick={exportPDF}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
        >
          Export as PDF
        </button>
        <button
          onClick={exportXML}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          Export as XML
        </button>
      </div>
    </div>
  );
};

export default Analytics;
