"use client";
import Protected from "../../components/Protected";
import CrudSuite from "../../components/CrudSuite";
import { useState } from "react";

export default function ModelsPage() {
  const [pUHT, setPUHT] = useState<string>("");
  const [range, setRange] = useState<string>("");
  const [ingredients, setIngredients] = useState<string>("[]");
  const [weights, setWeights] = useState<string>("[]");

  return (
    <Protected>
      <div className="min-h-screen w-full flex flex-col items-center gap-6 p-6">
        <div className="text-2xl font-bold">Models</div>
        <CrudSuite
          basePath="/models"
          entityName="Model"
          extraFields={
            <div className="w-full flex flex-col sm:flex-row sm:flex-wrap gap-2 items-start sm:items-end">
              <div className="flex flex-col gap-1 w-full sm:w-auto">
                <label className="text-sm">pUHT (number)</label>
                <input
                  className="border rounded px-3 py-2 w-full sm:w-48"
                  placeholder="e.g. 10"
                  value={pUHT}
                  onChange={(e) => setPUHT(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-1 w-full sm:w-auto">
                <label className="text-sm">Range</label>
                <input
                  className="border rounded px-3 py-2 w-full sm:w-48"
                  placeholder="e.g. A-B"
                  value={range}
                  onChange={(e) => setRange(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-1 w-full sm:w-auto">
                <label className="text-sm">Ingredients (JSON array)</label>
                <input
                  className="border rounded px-3 py-2 w-full sm:w-64"
                  placeholder='e.g. ["sugar","salt"]'
                  value={ingredients}
                  onChange={(e) => setIngredients(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-1 w-full sm:w-auto">
                <label className="text-sm">Weights (JSON array)</label>
                <input
                  className="border rounded px-3 py-2 w-full sm:w-64"
                  placeholder="e.g. [1,2,3]"
                  value={weights}
                  onChange={(e) => setWeights(e.target.value)}
                />
              </div>
            </div>
          }
          buildBody={({ name, description }) => {
            let ing: any = [];
            let w: any = [];
            try {
              ing = JSON.parse(ingredients || "[]");
            } catch {}
            try {
              w = JSON.parse(weights || "[]");
            } catch {}
            return {
              name,
              description,
              pUHT: pUHT ? Number(pUHT) : null,
              range,
              ingredients: ing,
              weight: w,
            };
          }}
        />
      </div>
    </Protected>
  );
}
