"use client";
import { useEffect, useState } from "react";
import { loadSession } from "../../utils/storage";
import { exportCSV, exportPDF } from "../../utils/export";

export default function ResultsPage() {
  type TrialResult = {
    trial: number;
    sequence: string[];
    userResponse: string[];
    correct: boolean;
    responseTime: number;
    timestamp: string;
  };
  const [results, setResults] = useState<TrialResult[]>([]);

  useEffect(() => {
  const sessionResults = loadSession<TrialResult[]>("memory-test-results", []);
  setResults(sessionResults);
  }, []);

  function handleExportCSV() {
    const rows = [
      ["Trial", "Stimulus", "Response", "Correct", "Response Time (ms)"]
    ];
    results.forEach((r, i) => {
      rows.push([
        String(i + 1),
        r.stimulus ?? "",
        r.response ?? "",
        r.correct ? "Yes" : "No",
        r.responseTime ? String(r.responseTime) : ""
      ]);
    });
    exportCSV("memory-test-results.csv", rows);
  }

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-4">
      <h1 className="text-3xl font-bold mb-4">Results Dashboard</h1>
      <div className="mb-4 flex gap-4">
        <button onClick={handleExportCSV} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">Export CSV</button>
        <button onClick={exportPDF} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Export PDF</button>
      </div>
      {results.length === 0 ? (
        <p>No results found.</p>
      ) : (
        <table className="w-full max-w-2xl bg-white rounded shadow text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2">Trial</th>
              <th className="p-2">Stimulus</th>
              <th className="p-2">Response</th>
              <th className="p-2">Correct</th>
              <th className="p-2">Response Time (ms)</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r, i) => (
              <tr key={i} className="border-t">
                <td className="p-2 text-center">{i + 1}</td>
                <td className="p-2 text-center">{r.stimulus}</td>
                <td className="p-2 text-center">{r.response}</td>
                <td className="p-2 text-center">{r.correct ? "Yes" : "No"}</td>
                <td className="p-2 text-center">{r.responseTime}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}