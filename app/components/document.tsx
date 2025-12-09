"use client";

interface Props {
  index: number;
  data: any;
  update: (index: number, updated: any) => void;
  remove: (index: number) => void;
  canDelete: boolean;
}

export default function DocumentRow({ index, data, update, remove, canDelete }: Props) {
  const handleChange = (e: any) => {
    update(index, {
      ...data,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e: any) => {
    update(index, { ...data, file: e.target.files[0] });
  };

  return (
    <div className="grid grid-cols-4 items-center gap-3 border p-3 rounded">
      <input
        name="fileName"
        placeholder="File Name"
        className="border p-2 rounded"
        value={data.fileName}
        onChange={handleChange}
        required
      />

      <select
        name="fileType"
        className="border p-2 rounded"
        value={data.fileType}
        onChange={handleChange}
        required
      >
        <option value="">Type of File</option>
        <option value="image">Image</option>
        <option value="pdf">PDF</option>
      </select>

      <input
        type="file"
        accept={data.fileType === "pdf" ? "application/pdf" : "image/*"}
        className="border p-2 rounded"
        onChange={handleFileChange}
        required
      />

      {canDelete ? (
        <button
          type="button"
          onClick={() => remove(index)}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          🗑
        </button>
      ) : (
        <span></span>
      )}
    </div>
  );
}
