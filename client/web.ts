import { Platform } from "react-native";

// Ctrl+R을 누르면 지금 열린 워크스페이스 id를 넘긴다. 웹(데스크톱)에서만 동작한다.
export function onRenameKey(hostId: string, run: (id: string) => void): () => void {
  if (Platform.OS !== "web") return () => {};
  const win = globalThis as any;

  function onKey(e: any) {
    // 한글 자판이라 글자가 달라져도 되도록 글자 대신 자판 위치를 본다.
    if (e.code !== "KeyR" || !e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.repeat) return;
    const [, host, id] = win.location.pathname.match(/^\/h\/([^/]+)\/workspace\/([^/]+)/) ?? [];
    if (!id || decodeURIComponent(host) !== hostId) return;
    e.preventDefault();
    e.stopPropagation();
    run(decodeURIComponent(id));
  }

  win.addEventListener("keydown", onKey, true);
  return () => win.removeEventListener("keydown", onKey, true);
}
