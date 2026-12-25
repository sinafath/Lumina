// app/test-upload/page.tsx
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import uploadImage from "@/web/actions/upload-image";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/ui/components/Base/combobox";
import {
  assignUploadedImage,
  deleteGalleryImage,
  getGalleryImages,
  getImageAssignmentOptions,
} from "@/app/[lang]/test/image-assignment";
import imageLoader from "@/ui/lib/image-loader";

const MAX_UPLOAD_SIZE_BYTES = 19_000_000;

type UploadedImage = Awaited<ReturnType<typeof uploadImage>> & {
  fileName: string;
  alt: string;
};

export default function TestUploadPage() {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loadingOptions, setLoadingOptions] = useState(false);
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);
  const [assignedCount, setAssignedCount] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [options, setOptions] = useState<
    Awaited<ReturnType<typeof getImageAssignmentOptions>> | null
  >(null);
  const [targetType, setTargetType] = useState<
    "experience" | "category"
  >("experience");
  const [targetId, setTargetId] = useState("");
  const [assigned, setAssigned] = useState(false);
  const [gallery, setGallery] = useState<
    Awaited<ReturnType<typeof getGalleryImages>>
  >([]);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  async function loadGallery() {
    try {
      setGallery(await getGalleryImages());
    } catch (galleryError) {
      setError(
        galleryError instanceof Error
          ? galleryError.message
          : "Could not load the gallery.",
      );
    }
  }

  useEffect(() => {
    void loadGallery();
  }, []);

  async function loadAssignmentOptions() {
    setLoadingOptions(true);
    setError(null);
    try {
      const assignmentOptions = await getImageAssignmentOptions();
      setOptions(assignmentOptions);

      if (assignmentOptions.experiences.length > 0) {
        setTargetType("experience");
        setTargetId(String(assignmentOptions.experiences[0].id));
      } else if (assignmentOptions.categories.length > 0) {
        setTargetType("category");
        setTargetId(String(assignmentOptions.categories[0].id));
      } else {
        setTargetType("experience");
        setTargetId("");
      }
    } catch (optionsError) {
      setError(
        `Assignment options could not be loaded: ${optionsError instanceof Error ? optionsError.message : "Unknown error"
        }`,
      );
    } finally {
      setLoadingOptions(false);
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setUploadedImages([]);
    setAssignedCount(0);
    setOptions(null);
    setAssigned(false);

    const formData = new FormData(e.currentTarget);
    try {
      const fileEntries = formData.getAll("file");
      const files: File[] = [];
      for (const entry of fileEntries) {
        if (!(entry instanceof File) || entry.size === 0) {
          throw new Error("No files selected or an invalid file was provided");
        }
        if (entry.size > MAX_UPLOAD_SIZE_BYTES) {
          throw new Error(`Each image must be smaller than 19 MB: ${entry.name}`);
        }
        files.push(entry);
      }

      if (files.length === 0) {
        throw new Error("No files selected");
      }

      const title = String(formData.get("title") ?? "").trim();
      for (const file of files) {
        const uploadedImage = await uploadImage(file);
        setUploadedImages((current) => [
          ...current,
          {
            ...uploadedImage,
            fileName: file.name,
            alt: title || file.name,
          },
        ]);
      }

      await loadAssignmentOptions();
    } catch (uploadError) {
      setError(
        uploadError instanceof Error ? uploadError.message : "Upload failed",
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleAssign(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (uploadedImages.length === 0 || !targetId) return;
    setSaving(true);
    setError(null);
    try {
      for (let index = assignedCount; index < uploadedImages.length; index += 1) {
        const image = uploadedImages[index];
        await assignUploadedImage({
          storageKey: image.storageKey,
          alt: image.alt,
          targetType,
          targetId: Number(targetId),
        });
        setAssignedCount(index + 1);
      }
      setAssigned(true);
      await loadGallery();
    } catch (assignmentError) {
      setError(
        assignmentError instanceof Error
          ? assignmentError.message
          : "Image assignment failed",
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number, alt: string | null) {
    if (!window.confirm(`Delete "${alt || "this image"}"?`)) return;

    setDeletingId(id);
    setError(null);
    try {
      await deleteGalleryImage(id);
      setGallery((current) => current.filter((image) => image.id !== id));
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Could not delete the image.",
      );
    } finally {
      setDeletingId(null);
    }
  }

  const targetOptions =
    targetType === "experience"
      ? options?.experiences.map((experience) => ({
          id: String(experience.id),
          label:
            experience.translations.find(
              (translation) => translation.language === "en",
            )?.title ??
            experience.translations[0]?.title ??
            experience.slug,
        })) ?? []
      : options?.categories.map((category) => ({
          id: String(category.id),
          label:
            category.translations.find(
              (translation) => translation.language === "en",
            )?.name ??
            category.translations[0]?.name ??
            category.slug,
        })) ?? [];
  const remainingCount = uploadedImages.length - assignedCount;

  return (
    <main className="mx-auto max-w-5xl space-y-8 p-8">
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
          <label className="block text-sm font-medium mb-1">Files</label>
          <input
            name="file"
            type="file"
            accept="image/*"
            multiple
            required
            className="w-full"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Processing & Uploading..." : "Upload Files & Generate Variants"}
        </button>
      </form>

      {error && (
        <div className="p-4 bg-red-100 text-red-700 rounded">
          Error: {error}
        </div>
      )}

      {uploadedImages.length > 0 && (
        <div className="p-4 bg-green-50 border border-green-200 rounded space-y-4">
          <h2 className="font-semibold text-green-800">
            Uploaded {uploadedImages.length}{" "}
            {uploadedImages.length === 1 ? "image" : "images"}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {uploadedImages.map((uploadedImage) => (
              <div
                key={uploadedImage.storageKey}
                className="space-y-2 rounded border bg-white p-3"
              >
                <p className="truncate text-sm font-medium">
                  {uploadedImage.fileName}
                </p>
                <pre className="text-xs rounded bg-gray-50 p-2 overflow-x-auto">
                  {JSON.stringify(uploadedImage, null, 2)}
                </pre>
                <div className="relative h-64 border rounded overflow-hidden">
                  <Image
                    src={uploadedImage.storageKey}
                    loader={imageLoader}
                    alt={uploadedImage.alt}
                    fill
                  />
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleAssign} className="space-y-3 border-t pt-4">
            <h3 className="font-medium">Add image to</h3>
            {!options && (
              <button
                type="button"
                onClick={loadAssignmentOptions}
                disabled={loadingOptions}
                className="text-sm text-blue-700 underline disabled:opacity-50"
              >
                {loadingOptions ? "Loading targets..." : "Load targets"}
              </button>
            )}
            <label className="block text-sm">
              Type
              <select
                value={targetType}
                onChange={(e) => {
                  const nextType =
                    e.target.value === "category" ? "category" : "experience";
                  setTargetType(nextType);
                  // Reset targetId to the first available item of the selected type if possible
                  if (options) {
                    const nextTargets =
                      nextType === "experience"
                        ? options.experiences
                        : options.categories;
                    setTargetId(
                      nextTargets.length > 0
                        ? String(nextTargets[0].id)
                        : "",
                    );
                  } else {
                    setTargetId("");
                  }
                }}
                className="mt-1 w-full border p-2 rounded"
                disabled={
                  !options ||
                  loadingOptions ||
                  saving ||
                  assigned ||
                  assignedCount > 0
                }
              >
                <option value="experience">Experience</option>
                <option value="category">Category</option>
              </select>
            </label>

            <label className="block text-sm">
              {targetType === "experience" ? "Experience" : "Category"}
              <Combobox
                selectedKey={targetId || null}
                onSelectionChange={(key) =>
                  setTargetId(key === null ? "" : String(key))
                }
                isRequired
                isDisabled={
                  !options ||
                  !targetOptions.length ||
                  loadingOptions ||
                  saving ||
                  assigned ||
                  assignedCount > 0
                }
                aria-label={
                  targetType === "experience" ? "Experience" : "Category"
                }
                className="mt-1 w-full"
                allowsEmptyCollection
              >
                <ComboboxInput
                  placeholder={`Select ${targetType}`}
                  className="mt-1 w-full"
                  showTrigger
                />
                <ComboboxContent className="border border-gray-400">
                  <ComboboxList
                    renderEmptyState={() => (
                      <ComboboxEmpty>
                        No matching {targetType}s found.
                      </ComboboxEmpty>
                    )}
                  >
                    {targetOptions.map((option) => (
                      <ComboboxItem
                        key={option.id}
                        id={option.id}
                        value={option}
                        textValue={option.label}
                      >
                        {option.label}
                      </ComboboxItem>
                    ))}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            </label>

            {options && targetOptions.length === 0 && (
              <p className="text-sm text-gray-600">
                No {targetType}s are available.
              </p>
            )}

            <button
              type="submit"
              disabled={
                !options ||
                !targetId ||
                loadingOptions ||
                saving ||
                assigned ||
                remainingCount === 0
              }
              className="px-4 py-2 bg-green-700 text-white rounded hover:bg-green-800 disabled:opacity-50"
            >
              {assigned
                ? "Images assigned"
                : saving
                  ? `Assigning ${assignedCount + 1} of ${uploadedImages.length}...`
                  : `Add ${remainingCount} ${remainingCount === 1 ? "image" : "images"}`}
            </button>
          </form>
        </div>
      )}

      <section className="space-y-4 border-t pt-8">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm text-gray-500">Test media library</p>
            <h2 className="text-2xl font-bold">Image gallery</h2>
          </div>
          <span className="text-sm text-gray-500">{gallery.length} images</span>
        </div>

        {gallery.length === 0 ? (
          <div className="rounded-lg border border-dashed p-10 text-center text-gray-500">
            No images found.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((image) => {
              const title =
                image.experience?.translations[0]?.title ||
                image.category?.translations[0]?.name ||
                "Unassigned";
              const deleting = deletingId === image.id;

              return (
                <article
                  key={image.id}
                  className="group relative flex flex-col h-64 rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-3 border-t border-gray-100 px-4 py-3">
                    <p className="min-w-0 truncate text-sm font-medium text-gray-900">
                      {image.alt || title}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleDelete(image.id, image.alt)}
                      disabled={deletingId !== null}
                      className="shrink-0 rounded-md border border-red-200 bg-black px-3 py-1.5 text-sm font-medium text-red-700 shadow-sm transition-colors hover:border-red-300 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {deleting ? "Deleting..." : "Delete image"}
                    </button>
                  </div>
                  <div className="relative flex bg-gray-100" style={{ minHeight: "16rem" }}>
                    <Image
                      src={image.url}
                      loader={imageLoader}
                      alt={image.alt || title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
