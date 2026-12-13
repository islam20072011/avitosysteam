"use client";

import Image from "next/image";
import { useState } from "react";
import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function ProductThumb({
  src,
  alt,
  className,
  sizes = "120px",
  priority = false,
}: {
  src?: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={cn("relative overflow-hidden bg-paper-deep", className)}>
      {src && !failed ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center bg-[linear-gradient(135deg,#e6e6dd_0%,#d7d8ce_100%)] text-muted-foreground">
          <div className="flex flex-col items-center gap-1.5">
            <ImageIcon className="h-5 w-5" strokeWidth={1.5} />
            <span className="mono-label text-[9px] opacity-70">фото</span>
          </div>
        </div>
      )}
    </div>
  );
}
