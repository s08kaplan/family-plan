// src/components/health/HealthSection.tsx
import { useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "~/components/table/DataTable";
import type { CreateHealthInput, HealthRecord } from "~/types/domain";

interface HealthSectionProps {
  records: HealthRecord[];
  onCreate: (data: CreateHealthInput) => Promise<unknown>;
  onDelete: (id: string) => void;
  isPending: boolean;
}

const splitCsv = (val: string) =>
  val.split(",").map((s) => s.trim()).filter(Boolean);

export function HealthSection({ records, onCreate, onDelete, isPending }: HealthSectionProps) {
  const [lastHospitalVisit, setLastHospitalVisit] = useState("");
  const [departments, setDepartments] = useState("");
  const [diagnosesInput, setDiagnosesInput] = useState("");
  const [medicinesInput, setMedicinesInput] = useState("");

  const columns: ColumnDef<HealthRecord, unknown>[] = [
    { accessorKey: "lastHospitalVisit", header: "Last Visit" },
    { accessorKey: "departments", header: "Department" },
    {
      accessorKey: "diagnoses",
      header: "Diagnoses",
      cell: ({ row }) => row.original.diagnoses.join(", ") || "-",
    },
    {
      accessorKey: "medicines",
      header: "Medicines",
      cell: ({ row }) => (row.original.medicines ?? []).join(", ") || "-",
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <button
          type="button"
          onClick={() => onDelete(row.original.id)}
          className="text-red-600 hover:underline text-xs"
        >
          Delete
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          await onCreate({
            lastHospitalVisit,
            departments,
            diagnoses: splitCsv(diagnosesInput),
            medicines: splitCsv(medicinesInput),
          });
          setLastHospitalVisit("");
          setDepartments("");
          setDiagnosesInput("");
          setMedicinesInput("");
        }}
        className="grid grid-cols-1 sm:grid-cols-5 gap-2"
      >
        <input
          type="date"
          value={lastHospitalVisit}
          onChange={(e) => setLastHospitalVisit(e.target.value)}
          required
          className="border rounded px-3 py-1.5 text-sm"
        />
        <input
          value={departments}
          onChange={(e) => setDepartments(e.target.value)}
          placeholder="Department"
          required
          className="border rounded px-3 py-1.5 text-sm"
        />
        <input
          value={diagnosesInput}
          onChange={(e) => setDiagnosesInput(e.target.value)}
          placeholder="Diagnoses (comma separated)"
          className="border rounded px-3 py-1.5 text-sm"
        />
        <input
          value={medicinesInput}
          onChange={(e) => setMedicinesInput(e.target.value)}
          placeholder="Medicines (comma separated)"
          className="border rounded px-3 py-1.5 text-sm"
        />
        <button
          type="submit"
          disabled={isPending}
          className="bg-black text-white rounded px-4 py-1.5 text-sm"
        >
          Add Record
        </button>
      </form>

      <DataTable data={records} columns={columns} searchPlaceholder="Search health records..." />
    </div>
  );
}