import { xmlStrToWorkspace } from "./chatblocks.ts";

const dropArea = document.getElementsByClassName("container")[0] as HTMLElement;

["dragenter", "dragover", "dragleave", "drop"].forEach((eventName) => {
  dropArea.addEventListener(eventName, preventDefaults, false);
});

["dragenter", "dragover"].forEach((eventName) => {
  dropArea.addEventListener(eventName, blockEditor, false);
});

["dragleave", "drop"].forEach((eventName) => {
  dropArea.addEventListener(eventName, unblockEditor, false);
});

dropArea.addEventListener("drop", handleDrop, false);

function handleDrop(e: Event): void {
  const dt = (e as DragEvent).dataTransfer;
  const file = dt?.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (readerEvt: ProgressEvent<FileReader>) => {
    const result = readerEvt.target?.result;
    if (typeof result === "string") {
      xmlStrToWorkspace(file.name, result);
    }
  };
  reader.readAsText(file);
}

function blockEditor(): void {
  document.getElementById("workspace")?.classList.add("blocks-blocker");
}

function unblockEditor(): void {
  document.getElementById("workspace")?.classList.remove("blocks-blocker");
}

function preventDefaults(e: Event): void {
  e.stopPropagation();
  e.preventDefault();
  const dragEvent = e as DragEvent;
  if (dragEvent.dataTransfer) {
    dragEvent.dataTransfer.dropEffect = "copy";
  }
}
