"use client";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { downloadUrl } from "./var";

type VideoPreviewProps = {
  fileName: string;
};

// The backend only returns a file name, so the media URL is rebuilt from the
// backend base URL. nginx serves ./videos at /downloads/<fileName>.
export function VideoPreview({ fileName }: VideoPreviewProps) {
  const src = downloadUrl(fileName);

  const handleDownload = () => {
    // Click a real link to the file so the browser's own download manager
    // streams it (progress, pause/resume) instead of us buffering the whole
    // video in memory and handing it over only after the fetch has finished.
    const link = document.createElement("a");
    link.href = src;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <div className="flex flex-col gap-3">
      <video
        src={src}
        controls
        preload="metadata"
        playsInline
        className="w-full max-h-80 rounded-xl bg-black"
      >
        Your browser does not support the video tag.
      </video>

      <Button
        type="button"
        onClick={handleDownload}
        className="w-full"
        aria-label={`Download ${fileName}`}
      >
        <Download className="w-4 h-4 mr-2" aria-hidden="true" />
        Download video
      </Button>

      <p className="text-xs text-center break-all text-gray-500 dark:text-gray-400">
        {fileName}
      </p>
    </div>
  );
}
