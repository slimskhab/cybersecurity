"use client";
import { useEffect, useState } from "react";
import { apiFetch } from "../lib/api";
import { getToken } from "../lib/auth";

type Item = { id: number; name: string; description?: string | null } & Record<
  string,
  any
>;

export default function CrudSuite({
  basePath,
  entityName,
  extraFields,
  buildBody,
}: {
  basePath: string;
  entityName: string;
  extraFields?: React.ReactNode;
  buildBody?: (base: {
    name: string;
    description: string;
  }) => Record<string, any>;
}) {
  const [list, setList] = useState<Item[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [q, setQ] = useState("");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const token = getToken() || undefined;

  async function refresh() {
    setError(null);
    try {
      const data = await apiFetch<Item[]>(basePath, { token, query: { q } });
      setList(data);
    } catch (e: any) {
      setError(e.message);
    }
  }

  useEffect(() => {
    if (token) refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  async function createItem(body: Record<string, any>) {
    setError(null);
    try {
      await apiFetch<Item>(basePath, { method: "POST", token, body });
      refresh();
    } catch (e: any) {
      setError(e.message);
    }
  }

  async function updateItem(body: Record<string, any>) {
    if (!selectedId) return;
    setError(null);
    try {
      await apiFetch<Item>(`${basePath}/${selectedId}`, {
        method: "PUT",
        token,
        body,
      });
      refresh();
    } catch (e: any) {
      setError(e.message);
    }
  }

  async function deleteItem(id: number) {
    setError(null);
    try {
      await apiFetch(`${basePath}/${id}`, { method: "DELETE", token });
      refresh();
    } catch (e: any) {
      setError(e.message);
    }
  }

  return (
    <div className="w-full max-w-5xl border rounded-lg p-4 space-y-3">
      <div className="text-lg font-semibold">{entityName}s</div>
      <div className="flex flex-col gap-3">
        <div className="w-full flex flex-col sm:flex-row sm:flex-wrap gap-2 items-start sm:items-end">
          <div className="flex flex-col gap-1 w-full sm:w-auto">
            <label className="text-sm">Name</label>
            <input
              className="border rounded px-3 py-2 w-full sm:w-64"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
            />
          </div>
          <div className="flex flex-col gap-1 w-full sm:w-auto">
            <label className="text-sm">Description</label>
            <textarea
              className="border rounded px-3 py-2 w-full sm:w-80 h-24"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description"
            />
          </div>
          {extraFields}
          <div className="flex gap-2 flex-wrap">
            <button
              className="px-3 py-2 rounded bg-black text-white"
              onClick={() =>
                createItem(
                  buildBody
                    ? buildBody({ name, description })
                    : { name, description }
                )
              }
            >
              Create
            </button>
            <button
              className="px-3 py-2 rounded border"
              onClick={() =>
                updateItem(
                  buildBody
                    ? buildBody({ name, description })
                    : { name, description }
                )
              }
              disabled={!selectedId}
            >
              Update
            </button>
          </div>
        </div>

        <div className="flex items-end gap-2 flex-wrap">
          <div className="flex flex-col gap-1 w-full sm:w-auto">
            <label className="text-sm">Search</label>
            <input
              className="border rounded px-3 py-2 w-full sm:w-80"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search query"
            />
          </div>
          <button className="px-3 py-2 rounded border" onClick={refresh}>
            Refresh
          </button>
        </div>

        {error && <div className="text-red-600 text-sm">{error}</div>}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {list.map((it) => (
            <div
              key={it.id}
              className={`border rounded p-3 space-y-2 ${
                selectedId === it.id ? "ring-2 ring-black" : ""
              }`}
            >
              <div className="flex justify-between items-center">
                <div className="font-semibold">
                  #{it.id} - {it.name}
                </div>
                <div className="flex gap-2">
                  <button
                    className="px-2 py-1 text-xs rounded border"
                    onClick={() => setSelectedId(it.id)}
                  >
                    Select
                  </button>
                  <button
                    className="px-2 py-1 text-xs rounded border text-red-700"
                    onClick={() => deleteItem(it.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
              <div className="text-xs text-gray-500">Description</div>
              {/* eslint-disable-next-line react/no-danger */}
              <div
                className="prose max-w-none border rounded p-2 bg-white"
                dangerouslySetInnerHTML={{ __html: it.description || "" }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
