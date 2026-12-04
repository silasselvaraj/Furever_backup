import { useEffect, useMemo, useRef, useState, type ChangeEvent } from "react";

interface PhotoCaptureProps {
  id: string;
  file: File | null | undefined;
  onChange: (file: File | null) => void;
  disabled?: boolean;
  help: string;
  alt: string;
  title?: string;
}

/** Shared camera/file input with preview and retake behavior for every photo workflow. */
export function PhotoCapture({ id, file, onChange, disabled = false, help, alt, title = "Dog photo" }: PhotoCaptureProps) {
  const preview = useMemo(() => file ? URL.createObjectURL(file) : "", [file]);
  const [choiceOpen, setChoiceOpen] = useState(false);
  const galleryInput = useRef<HTMLInputElement>(null);
  const cameraInput = useRef<HTMLInputElement>(null);
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);
  const selectSource = (source: "camera" | "gallery") => {
    setChoiceOpen(false);
    (source === "camera" ? cameraInput : galleryInput).current?.click();
  };
  const receiveFile = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.files?.[0] ?? null);
    event.currentTarget.value = "";
  };

  return <>
    <div className="capture-field">
      <span className="capture-field-title">{title}</span>
      <button className="file-picker file-picker-button" type="button" disabled={disabled} aria-describedby={`${id}-help`} onClick={() => setChoiceOpen(true)}>
        <span className="file-picker-icon" aria-hidden="true">＋</span>
        <strong>{file ? file.name : "Choose a clear dog photo"}</strong>
        <span className="file-picker-action">{file ? "Choose another photo" : "Take or choose a photo"}</span>
      </button>
      <input ref={galleryInput} className="photo-input-hidden" id={`${id}-gallery`} type="file" disabled={disabled} accept="image/jpeg,image/png,image/webp,image/heic" onChange={receiveFile} />
      <input ref={cameraInput} className="photo-input-hidden" id={`${id}-camera`} type="file" disabled={disabled} accept="image/jpeg,image/png,image/webp,image/heic" capture="environment" onChange={receiveFile} />
      <small id={`${id}-help`}>{help}</small>
    </div>
    {choiceOpen && <div className="photo-choice-backdrop" role="presentation" onClick={() => setChoiceOpen(false)}><div className="photo-choice-dialog" role="dialog" aria-modal="true" aria-labelledby={`${id}-choice-title`} onClick={(event) => event.stopPropagation()}><h2 id={`${id}-choice-title`}>Choose a photo source</h2><p>Take a new photo or select one already on your device.</p><div className="photo-choice-actions"><button className="btn btn-primary" type="button" onClick={() => selectSource("camera")}>Take a photo</button><button className="btn btn-secondary" type="button" onClick={() => selectSource("gallery")}>Choose from gallery</button></div><button className="photo-choice-cancel" type="button" onClick={() => setChoiceOpen(false)}>Cancel</button></div></div>}
    {preview && <div className="registry-preview capture-photo-preview"><img src={preview} alt={alt} /></div>}
  </>;
}
