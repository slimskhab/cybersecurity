"use client";
import Protected from "../../components/Protected";
import CrudSuite from "../../components/CrudSuite";

export default function IngredientsPage() {
  return (
    <Protected>
      <div className="min-h-screen w-full flex flex-col items-center gap-6 p-6">
        <div className="text-2xl font-bold">Ingredients</div>
        <CrudSuite basePath="/ingredients" entityName="Ingredient" />
      </div>
    </Protected>
  );
}
