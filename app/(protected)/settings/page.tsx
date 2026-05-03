"use client";

import DataTable from "@/components/DataTable";
import FormModal from "@/components/modals/EditModal";
import { ColumnDef } from "@tanstack/react-table";
import { useState } from "react";

type Horse = {
  id: number;
  name: string;
  age: number;
  weight: number;
  sex: string;
  training: string;
  observations: string;
  active: boolean;
};

export default function SettingsPage() {
  const user = {
    username: "luise",
    password: "********",
  };

  const horses: Horse[] = [
    {
      id: 1,
      name: "Bella",
      age: 7,
      weight: 450,
      sex: "Mare",
      training: "Light work",
      observations: "Sensitive digestion",
      active: true,
    },
    {
      id: 2,
      name: "Apollo",
      age: 10,
      weight: 520,
      sex: "Stallion",
      training: "Competition",
      observations: "Strong temperament",
      active: true,
    },
    {
      id: 3,
      name: "Luna",
      age: 5,
      weight: 430,
      sex: "Mare",
      training: "Rehab",
      observations: "Recovering injury",
      active: false,
    },
  ];

  const [editOpen, setEditOpen] = useState(false);
  const [selectedHorse, setSelectedHorse] = useState<Horse | null>(null);
  const columns: ColumnDef<Horse>[] = [
    {
      header: "Name",
      accessorKey: "name",
    },
    {
      header: "Age [years]",
      accessorKey: "age",
    },
    {
      header: "Weight [Kg]",
      accessorKey: "weight",
    },
    {
      header: "Sex",
      accessorKey: "sex",
    },
    {
      header: "Training",
      accessorKey: "training",
    },
    {
      header: "Observations",
      accessorKey: "observations",
    },
    {
      header: "Status",
      cell: ({ row }) =>
        row.original.active ? (
          <span className="text-green-600 font-medium">Active</span>
        ) : (
          <span className="text-gray-400">Inactive</span>
        ),
    },
    {
        header: "Actions",
        cell: ({ row }) => (
            <div className="flex gap-2">
            <button
                onClick={() => {
                setSelectedHorse(row.original);
                setEditOpen(true);
                }}
                className="px-2 py-1 text-xs border rounded hover:bg-gray-100"
            >
                Edit
            </button>

            <button className="px-2 py-1 text-xs border rounded text-red-600 hover:bg-red-50">
                Inactivate
            </button>
            </div>
        ),
        }
  ];

  return (
    <div className="p-6 space-y-8">

      {/* USER CARD */}
      <div className="border rounded-lg p-6 bg-white">
        <h2 className="text-lg font-semibold mb-4">User Settings</h2>
        <p className="text-sm">Username: {user.username}</p>
        <p className="text-sm">Password: {user.password}</p>

        <button className="mt-4 px-4 py-2 text-sm bg-black text-white rounded">
          Change credentials
        </button>
      </div>

      {/* HORSES TABLE */}
      <div className="border rounded-lg p-6 bg-white">
        <h2 className="text-lg font-semibold mb-4">
          Registered Horses
        </h2>

        <DataTable data={horses} columns={columns} />

         {/* MODAL */}
        <FormModal
            isOpen={editOpen}
            onClose={() => setEditOpen(false)}
            title={`Edit ${selectedHorse?.name ?? ""}`}
            initialValues={selectedHorse || {}}
            fields={[
            { name: "name", label: "Name", type: "text" },
            { name: "age", label: "Age", type: "number" },
            { name: "weight", label: "Weight", type: "number" },
            { name: "observations", label: "Observations", type: "textarea" },
            ]}
            onSubmit={(values) => {
            console.log("UPDATE HORSE:", values);
            setEditOpen(false);
            }}
        />
      </div>
    </div>
    
  );
}