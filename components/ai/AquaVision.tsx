"use client";

import { useState } from "react";
import { Upload, Image as ImageIcon, X, Loader2 } from "lucide-react";

export default function AquaVision() {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
    setResult(null);
  };

  const removeImage = () => {
    setImage(null);
    setPreview(null);
    setResult(null);
  };

  const analyzeImage = async () => {
    if (!image) return;

    setLoading(true);
    setResult(null);

    try {
      const formData = new FormData();

      formData.append("data", image);

      const response = await fetch(
        "http://localhost:5678/webhook/aquavision",
        {
          method: "POST",
          body: formData,
        }
      );

      if (!response.ok) {
        throw new Error("Failed to analyze image");
      }

      const data = await response.json();

      setResult(data.text || "No analysis was returned.");
    } catch (error) {
      console.error(error);
      setResult(
        "Unable to analyze the image. Please check that the AquaSentinel workflow is active."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full max-w-3xl mx-auto px-4 py-10">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">

        {/* Heading */}
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
            <ImageIcon size={24} />
          </div>

          <h2 className="text-2xl font-semibold text-white">
            AquaVision
          </h2>

          <p className="mt-2 text-sm text-white/60">
            Upload a photo of a water-related problem and let AquaSentinel
            visually analyze it.
          </p>
        </div>

        {/* Upload area */}
        {!preview ? (
          <label
            htmlFor="aquavision-upload"
            className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-white/20 bg-black/10 px-6 py-12 text-center transition hover:border-white/40 hover:bg-white/5"
          >
            <Upload size={30} className="mb-3 text-white/70" />

            <p className="text-sm font-medium text-white">
              Upload an image
            </p>

            <p className="mt-1 text-xs text-white/50">
              Water, pipes, leakage, tanks, discoloration, etc.
            </p>

            <input
              id="aquavision-upload"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageChange}
            />
          </label>
        ) : (
          <div className="relative overflow-hidden rounded-xl">
            <img
              src={preview}
              alt="Selected water problem"
              className="max-h-96 w-full object-contain bg-black/20"
            />

            <button
              type="button"
              onClick={removeImage}
              className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-black"
              aria-label="Remove image"
            >
              <X size={18} />
            </button>
          </div>
        )}

        {/* Analyze button */}
        {image && (
          <button
            type="button"
            onClick={analyzeImage}
            disabled={loading}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Analyzing Water Problem...
              </>
            ) : (
              "Analyze Water Problem"
            )}
          </button>
        )}

        {/* AI Result */}
        {result && (
          <div className="mt-6 rounded-xl border border-white/10 bg-black/20 p-5">
            <h3 className="mb-3 text-lg font-semibold text-white">
              AquaSentinel Analysis
            </h3>

            <p className="whitespace-pre-line text-sm leading-6 text-white/80">
              {result}
            </p>
          </div>
        )}

        {/* Disclaimer */}
        <p className="mt-4 text-center text-xs text-white/40">
          Image analysis provides visual guidance and does not replace
          laboratory water testing.
        </p>
      </div>
    </section>
  );
}