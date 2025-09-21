"use client";
import { useState } from "react";
import ConfigForm from "./ConfigForm";
import type { TestConfig } from "../../types/testConfig";

export default function TestPage() {
  const [config, setConfig] = useState<TestConfig|null>(null);
  // Placeholder for trial state and results
  // const [trialState, setTrialState] = useState(...);
  // const [results, setResults] = useState(...);

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-4">
      <h1 className="text-3xl font-bold mb-4">Memory Test Runner</h1>
      {!config ? (
        <ConfigForm onStart={setConfig} />
      ) : (
        <div className="w-full max-w-lg bg-white p-6 rounded shadow text-center">
          <p className="mb-4">Test will start here. (Trial runner coming next.)</p>
          <pre className="text-left bg-gray-100 p-2 rounded text-xs overflow-x-auto">{JSON.stringify(config, null, 2)}</pre>
        </div>
      )}
    </main>
  );
}