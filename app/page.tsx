"use client";

import { useState } from "react";
import Document from "./components/document";

export default function Home() {
  const [sameAs, setSameAs] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    dob: "",
    resStreet1: "",
    resStreet2: "",
    permStreet1: "",
    permStreet2: "",
    documents: [
      { fileName: "", fileType: "", file: null as File | null }
    ]
  });

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Copy Residential → Permanent
  const handleSameAs = () => {
    const newValue = !sameAs;
    setSameAs(newValue);

    if (newValue) {
      setFormData({
        ...formData,
        permStreet1: formData.resStreet1,
        permStreet2: formData.resStreet2
      });
    }
  };

  // Add Document Row
  const addDocumentRow = () => {
    setFormData({
      ...formData,
      documents: [
        ...formData.documents,
        { fileName: "", fileType: "", file: null }
      ]
    });
  };

  // Remove Document Row
  const removeDocumentRow = (index: number) => {
    const updated = formData.documents.filter((_, i) => i !== index);
    setFormData({ ...formData, documents: updated });
  };

  // Update Document Row
  const updateDocument = (index: number, updated: any) => {
    const newDocs = [...formData.documents];
    newDocs[index] = updated;
    setFormData({ ...formData, documents: newDocs });
  };

  // Submit Form
  const handleSubmit = async (e: any) => {
    e.preventDefault();

    //Check DOB
    const age = new Date().getFullYear() - new Date(formData.dob).getFullYear();
    if (age < 18) {
      alert("Minimum age must be 18 years.");
      return;
    }

    //Permanent Address mandatory if not sameAs
    if (!sameAs && (!formData.permStreet1 || !formData.permStreet2)) {
      alert("Permanent address is required.");
      return;
    }

    //Minimum 2 documents
    if (formData.documents.length < 2) {
      alert("Minimum 2 documents are required.");
      return;
    }

    const form = new FormData();

    Object.entries(formData).forEach(([key, value]) => {
      if (key !== "documents") form.append(key, value as string);
    });

    formData.documents.forEach((doc, i) => {
      if (doc.file) form.append(`file${i}`, doc.file);
      form.append(`fileName${i}`, doc.fileName);
      form.append(`fileType${i}`, doc.fileType);
    });

    const res = await fetch("/api", {
      method: "POST",
      body: form
    });

    alert("Form submitted!");
  };

  return (
    <div className="w-full flex justify-center p-10">
      <form className="w-full max-w-2xl space-y-6" onSubmit={handleSubmit}>

        <h1 className="text-2xl font-bold text-center">MERN STACK MACHINE TEST</h1>

        {/* Personal Details */}
        <div className="grid grid-cols-2 gap-4">
          <Input label="First Name" name="firstName" required onChange={handleChange} />
          <Input label="Last Name" name="lastName" required onChange={handleChange} />
          <Input label="E-mail" name="email" type="email" required onChange={handleChange} />
          <Input label="Date of Birth" name="dob" type="date" required onChange={handleChange} />
        </div>

        {/* Residential Address */}
        <h2 className="font-semibold">Residential Address</h2>
        <div className="grid grid-cols-2 gap-4">
          <Input label="Street 1" name="resStreet1" required onChange={handleChange} />
          <Input label="Street 2" name="resStreet2" required onChange={handleChange} />
        </div>

        {/* Same as Checkbox */}
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={sameAs} onChange={handleSameAs} />
          Same as Residential Address
        </label>

        {/* Permanent Address */}
        <h2 className="font-semibold">Permanent Address</h2>
        <div className="grid grid-cols-2 gap-4">
          <Input label="Street 1" name="permStreet1" onChange={handleChange} disabled={sameAs} required={!sameAs} value={formData.permStreet1} />
          <Input label="Street 2" name="permStreet2" onChange={handleChange} disabled={sameAs} required={!sameAs} value={formData.permStreet2} />
        </div>

        {/* Documents */}
        <h2 className="font-semibold">Upload Documents</h2>

        {formData.documents.map((doc, idx) => (
          <Document
            key={idx}
            index={idx}
            data={doc}
            update={updateDocument}
            remove={removeDocumentRow}
            canDelete={idx > 0}
          />
        ))}

        <button
          type="button"
          onClick={addDocumentRow}
          className="px-3 py-1 bg-blue-500 text-white rounded"
        >
          + Add Document
        </button>

        <button
          type="submit"
          className="w-full bg-black text-white py-3 rounded-md"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

function Input({ label, ...props }: any) {
  return (
    <div className="flex flex-col">
      <label>
        {label} {props.required && <span className="text-red-500">*</span>}
      </label>
      <input
        className="border p-2 rounded"
        {...props}
      />
    </div>
  );
}
