"use client";
import { useEffect, useRef, useState } from "react";
import { Button } from "@sharadox/interface-web-library/button";
import { PendingMark } from "@sharadox/interface-web-library/pending-mark";
import { Skeleton } from "@sharadox/interface-web-library/skeleton";
import { useToast } from "@sharadox/interface-web-library/toast";
import { encodeBase64Url } from "@sharadox/end-to-end-encryption-web-library/base-64-url";
import type { HealthPhoto } from "@sharadox/micael-pires-web-library/health-day/type";
import { useHealthData } from "@sharadox/micael-pires-web-library/health-data";
import { HEALTH_WORDS } from "@sharadox/micael-pires-web-library/health-words";
import { imageType } from "@sharadox/micael-pires-web-library/image-type";
import { RecordsGate } from "@sharadox/micael-pires-web-library/records-gate";
import { fillWords } from "@sharadox/micael-pires-web-library/word-fill";
import type { RecipePhotoProperties } from "@sharadox/micael-pires-web-library/recipe-photo/type";
import styles from "./index.module.scss";

const words = HEALTH_WORDS.nutrition;
const FIVE_MEGABYTES = 5 * 1024 * 1024;

/**
 * The owner's own photo of a recipe, kept end-to-end encrypted with their records: Add Your Own Photo (JPEG, PNG or
 * WebP up to 5 MB, the type read from the picture's bytes), Replace and Delete. A new photo shows at once and goes
 * back if it can't be saved. The picture is shown from memory with a plain `img` (a data address `next/image` can't
 * optimize), never sent anywhere.
 *
 * @example
 * <RecipePhoto locale="en" recipe="porridge" title="Porridge" />
 */
export function RecipePhoto({ locale, recipe, title, maximumBytes = FIVE_MEGABYTES }: RecipePhotoProperties) {
  const { status, readPhoto, writePhoto, deletePhoto } = useHealthData();
  const { notify } = useToast();
  const input = useRef<HTMLInputElement>(null);
  const [photo, setPhoto] = useState<HealthPhoto | null | undefined>(undefined);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (status !== "unlocked") return;
    let current = true;
    void readPhoto(recipe).then((read) => {
      if (current) setPhoto(read ?? null);
    });
    return () => {
      current = false;
    };
  }, [readPhoto, recipe, status]);

  const add = async (file: File) => {
    const bytes = new Uint8Array(await file.arrayBuffer());
    const type = imageType(bytes);
    if (!type || bytes.length > maximumBytes) {
      notify(words.photoRefused[locale], "error");
      return;
    }
    const before = photo;
    const next: HealthPhoto = {
      version: 1,
      recipe,
      type: `image/${type}`,
      data: encodeBase64Url(bytes),
      createdAt: new Date().toISOString(),
    };
    setPhoto(next);
    setPending(true);
    if (!(await writePhoto(next))) setPhoto(before);
    setPending(false);
  };

  const remove = async () => {
    const before = photo;
    setPhoto(null);
    setPending(true);
    if (!(await deletePhoto(recipe))) setPhoto(before);
    setPending(false);
  };

  const loading = <Skeleton label={HEALTH_WORDS.vault.loading[locale]} shape="card" />;
  return (
    <RecordsGate locale={locale} fallback={loading}>
      {photo === undefined ? (
        loading
      ) : (
        <div className={styles.photo}>
          {photo ? (
            // A data address from memory: next/image can't optimize it.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`data:${photo.type};base64,${photo.data.replaceAll("-", "+").replaceAll("_", "/")}${"=".repeat((4 - (photo.data.length % 4)) % 4)}`}
              alt={fillWords(words.photoAlternative[locale], { recipe: title })}
            />
          ) : (
            <p>{words.photoEmpty[locale]}</p>
          )}
          <input
            ref={input}
            className={styles.input}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            aria-label={words.photoAdd[locale]}
            onChange={(event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              if (file) void add(file);
            }}
          />
          <div className={styles.actions}>
            <Button
              look={photo ? "secondary" : "primary"}
              icon="image"
              disabled={pending}
              onClick={() => input.current?.click()}
            >
              {(photo ? words.photoReplace : words.photoAdd)[locale]}
            </Button>
            {photo && (
              <Button look="danger" icon="trash" disabled={pending} onClick={() => void remove()}>
                {words.photoDelete[locale]}
              </Button>
            )}
            {pending && <PendingMark label={HEALTH_WORDS.save.saving[locale]} />}
          </div>
        </div>
      )}
    </RecordsGate>
  );
}
