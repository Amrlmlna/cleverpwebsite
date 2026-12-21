import { useRef, useState } from "react";
import { PencilLine, Undo2 } from "lucide-react";
import s from "./home.module.css";
import styles from "./SentenceEditor.module.css";

type Props = { original: string; value: string; onSave: (text: string) => void };

export default function SentenceEditor({ original, value, onSave }: Props) {
  const [draft, setDraft] = useState<string | null>(null);
  const editButton = useRef<HTMLButtonElement>(null);
  const words = value.split(" ");
  const close = () => {
    setDraft(null);
    requestAnimationFrame(() => editButton.current?.focus({ preventScroll: true }));
  };
  if (draft !== null)
    return (
      <form
        className={styles.editor}
        onSubmit={(event) => {
          event.preventDefault();
          if (!draft.trim()) return;
          onSave(draft.trim());
          close();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            close();
          }
        }}
      >
        <textarea
          autoFocus
          aria-label="Kalimat pengalaman kerja"
          rows={5}
          maxLength={120}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <span>{draft.length}/120</span>
        <div className={styles.controls}>
          <button className={s.soft} type="submit" disabled={!draft.trim()}>
            Simpan
          </button>
          <button type="button" onClick={close}>
            Batal
          </button>
        </div>
      </form>
    );
  return (
    <>
      <p data-reveal="swap" key={value}>
        <mark>{words.slice(0, 5).join(" ")}</mark> {words.slice(5).join(" ")}
      </p>
      <div data-reveal="control" className={styles.controls}>
        <button type="button" className={s.soft} ref={editButton} onClick={() => setDraft(value)}>
          Ubah kalimat <PencilLine size={16} aria-hidden />
        </button>
        {value !== original && (
          <button
            aria-label="Kembalikan kalimat awal"
            type="button"
            onClick={() => {
              onSave(original);
              editButton.current?.focus();
            }}
          >
            <Undo2 aria-hidden size={19} />
          </button>
        )}
      </div>
    </>
  );
}
