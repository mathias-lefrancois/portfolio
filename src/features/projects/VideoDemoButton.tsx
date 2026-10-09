"use client";

import { useRef } from "react";
import { useLang } from "@/shared/lang/LanguageContext";
import { siteContent } from "@/shared/data/siteContent";
import { Dialog } from "@/shared/ui/Dialog";
import { LINK_CLASSES } from "@/shared/ui/linkClasses";
import { Play } from "lucide-react";
import type { TextByLang } from "@/shared/data/types";

type VideoDemoButtonProps = {
  src: TextByLang;
  poster: TextByLang;
  title: string;
};

export function VideoDemoButton({ src, poster, title }: VideoDemoButtonProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { lang } = useLang();
  return (
    <>
      <button
        onClick={() => dialogRef.current?.showModal()}
        className={`${LINK_CLASSES} flex cursor-pointer items-center gap-1`}
      >
        <Play className="size-4" aria-hidden="true" />
        {siteContent.ui.demo[lang]}
      </button>
      <Dialog
        ref={dialogRef}
        title={title}
        size="large"
        onClose={() => videoRef.current?.pause()}
      >
        <video
          ref={videoRef}
          src={src[lang]}
          poster={poster[lang]}
          controls
          preload="none"
          playsInline
          className="w-full aspect-video"
        />
      </Dialog>
    </>
  );
}
