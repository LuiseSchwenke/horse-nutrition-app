"use client";

import { useEffect, useState } from "react";

type Field = {
  name: string;
  label: string;
  type: "text" | "number" | "textarea";
};

type Props = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  fields: Field[];
  initialValues: Record<string, any>;
  onSubmit: (values: Record<string, any>) => void;
};

export default function FormModal({
  isOpen,
  onClose,
  title,
  fields,
  initialValues,
  onSubmit,
}: Props) {
  const [form, setForm] = useState<Record<string, any>>({});

  useEffect(() => {
    if (isOpen) {
      setForm(initialValues || {});
    }
  }, [isOpen, initialValues]);

  if (!isOpen) return null;

  function handleChange(name: string, value: any) {
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-lg p-6 rounded-lg relative">

        <button onClick={onClose} className="absolute top-2 right-3">
          ✕
        </button>

        <h2 className="text-lg font-semibold mb-4">{title}</h2>

        <div className="space-y-3">
          {fields.map((field) => (
            <div key={field.name}>
              <label className="text-sm font-medium">
                {field.label}
              </label>

              {field.type === "textarea" ? (
                <textarea
                  className="w-full border p-2 rounded"
                  value={form[field.name] ?? ""}
                  onChange={(e) =>
                    handleChange(field.name, e.target.value)
                  }
                />
              ) : (
                <input
                  type={field.type}
                  className="w-full border p-2 rounded"
                  value={form[field.name] ?? ""}
                  onChange={(e) =>
                    handleChange(field.name, e.target.value)
                  }
                />
              )}
            </div>
          ))}
        </div>

        <button
          onClick={() => onSubmit(form)}
          className="mt-4 px-4 py-2 bg-black text-white rounded"
        >
          Save
        </button>
      </div>
    </div>
  );
}