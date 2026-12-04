import { useEffect } from "react";
import { applyDocumentMeta, type OgType, type PageSeoInput } from "@/lib/seo";

export type DocumentMetaOptions = {
  path?: string;
  image?: string;
  imageAlt?: string;
  type?: OgType;
  noindex?: boolean;
  audience?: PageSeoInput["audience"];
};

export function useDocumentMeta(title: string, description?: string, options?: DocumentMetaOptions) {
  useEffect(() => {
    if (!description) {
      document.title = title;
      return;
    }
    const path = options?.path ?? window.location.pathname;
    applyDocumentMeta({
      title,
      description,
      path,
      image: options?.image,
      imageAlt: options?.imageAlt,
      type: options?.type,
      noindex: options?.noindex,
      audience: options?.audience,
    });
  }, [
    title,
    description,
    options?.path,
    options?.image,
    options?.imageAlt,
    options?.type,
    options?.noindex,
    options?.audience,
  ]);
}