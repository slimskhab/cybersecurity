"use client";
import Protected from "../../components/Protected";
import CrudSuite from "../../components/CrudSuite";
import { useState } from "react";

export default function ProcessesPage() {
  const [freezbeModelId, setModelId] = useState<string>("");
  const [steps, setSteps] = useState<string>("[]");
  const [tests, setTests] = useState<string>("[]");

  return (
    <Protected>
      <div className="min-h-screen w-full flex flex-col items-center gap-6 p-6">
        <div className="text-2xl font-bold">Processes</div>
        <CrudSuite
          basePath="/processes"
          entityName="Process"
          extraFields={
            <div className="w-full flex flex-col sm:flex-row sm:flex-wrap gap-2 items-start sm:items-end">
              <div className="flex flex-col gap-1 w-full sm:w-auto">
                <label className="text-sm">freezbeModelId (number)</label>
                <input
                  className="border rounded px-3 py-2 w-full sm:w-56"
                  placeholder="e.g. 1"
                  value={freezbeModelId}
                  onChange={(e) => setModelId(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-1 w-full sm:w-auto">
                <label className="text-sm">Steps (JSON array)</label>
                <input
                  className="border rounded px-3 py-2 w-full sm:w-64"
                  placeholder='e.g. ["mix","heat"]'
                  value={steps}
                  onChange={(e) => setSteps(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-1 w-full sm:w-auto">
                <label className="text-sm">Tests (JSON array)</label>
                <input
                  className="border rounded px-3 py-2 w-full sm:w-64"
                  placeholder='e.g. ["taste","color"]'
                  value={tests}
                  onChange={(e) => setTests(e.target.value)}
                />
              </div>
            </div>
          }
          buildBody={({ name, description }) => {
            let s: any = [];
            let t: any = [];
            try {
              s = JSON.parse(steps || "[]");
            } catch {}
            try {
              t = JSON.parse(tests || "[]");
            } catch {}
            return {
              name,
              description,
              freezbeModelId: freezbeModelId ? Number(freezbeModelId) : null,
              steps: s,
              tests: t,
            };
          }}
        />
      </div>
    </Protected>
  );
}
