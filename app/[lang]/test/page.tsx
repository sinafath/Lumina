// app/test-upload/page.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import { uploadImageAction } from "@/actions/upload-image";

export default function TestUploadPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    const formData = new FormData(e.currentTarget);

    try {
      const res = await uploadImageAction(formData);
      setResult(res);
    } catch (err: any) {
      setError(err?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  }

  const cdnBase = process.env.NEXT_PUBLIC_STORAGE_CDN_URL;

  return (
    <main className="p-8 max-w-xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Test Image Upload Action</h1>

      <form onSubmit={handleSubmit} className="space-y-4 border p-4 rounded-lg">
        <div>
          <label className="block text-sm font-medium mb-1">Title</label>
          <input
            name="title"
            type="text"
            placeholder="Sample test image"
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">File</label>
          <input
            name="file"
            type="file"
            accept="image/*"
            required
            className="w-full"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Processing & Uploading..." : "Upload & Generate Variants"}
        </button>
      </form>

      {error && (
        <div className="p-4 bg-red-100 text-red-700 rounded">
          Error: {error}
        </div>
      )}

      {result && (
        <div className="p-4 bg-green-50 border border-green-200 rounded space-y-4">
          <h2 className="font-semibold text-green-800">Upload Succeeded!</h2>
          <pre className="text-xs bg-white p-2 rounded overflow-x-auto">
            {JSON.stringify(result, null, 2)}
          </pre>

          <div>
            <p className="text-sm font-medium mb-2">Preview (384px variant):</p>
            <div className="relative w-64 h-64 border rounded overflow-hidden">
              <Image
                src={`${cdnBase}/${result.storageKey}/384.webp`}
                alt="Preview"
                fill
                sizes="256px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      )}
    </main>
  );
}