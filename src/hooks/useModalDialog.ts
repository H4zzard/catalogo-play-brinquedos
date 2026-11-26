"use client";

import { useEffect, useRef, type RefObject } from "react";

let scrollLocks = 0;

function lockScroll() {
  scrollLocks += 1;
  if (scrollLocks === 1) document.documentElement.classList.add("scroll-locked");
}

function unlockScroll() {
  scrollLocks = Math.max(0, scrollLocks - 1);
  if (scrollLocks === 0) document.documentElement.classList.remove("scroll-locked");
}

interface Options {
  /** Elemento que recebe o foco ao fechar (ex.: botão do carrinho). */
  returnFocusRef?: RefObject<HTMLElement | null>;
}

/**
 * Controla um <dialog> modal nativo a partir do estado React:
 * - showModal(): foco preso dentro do diálogo e fundo inerte;
 * - bloqueio de rolagem do fundo;
 * - botão "voltar" do celular fecha o diálogo (sem trocar de URL);
 * - devolve o foco ao elemento de origem ao fechar.
 */
export function useModalDialog(
  open: boolean,
  onRequestClose: () => void,
  { returnFocusRef }: Options = {},
) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const historyEntryRef = useRef(false);
  const onCloseRef = useRef(onRequestClose);

  useEffect(() => {
    onCloseRef.current = onRequestClose;
  }, [onRequestClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !open) return;

    const returnTarget = returnFocusRef?.current ?? (document.activeElement as HTMLElement | null);
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    lockScroll();

    // Entrada no histórico com a MESMA URL: o "voltar" do Android/iOS fecha o diálogo.
    window.history.pushState(window.history.state, "");
    historyEntryRef.current = true;

    const onPopState = () => {
      if (!historyEntryRef.current) return;
      historyEntryRef.current = false;
      onCloseRef.current();
    };
    const onCancel = (event: Event) => {
      // Esc: deixa o estado React decidir o fechamento.
      event.preventDefault();
      onCloseRef.current();
    };

    window.addEventListener("popstate", onPopState);
    dialog.addEventListener("cancel", onCancel);

    return () => {
      window.removeEventListener("popstate", onPopState);
      dialog.removeEventListener("cancel", onCancel);
      if (dialog.open) dialog.close();
      unlockScroll();
      if (historyEntryRef.current) {
        historyEntryRef.current = false;
        window.history.back();
      }
      if (returnTarget?.isConnected) returnTarget.focus({ preventScroll: true });
    };
  }, [open, returnFocusRef]);

  return dialogRef;
}
