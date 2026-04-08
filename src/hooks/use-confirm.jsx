"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { buttonVariants } from "@/components/ui/button";
import { useCallback, useRef, useState } from "react";

const DEFAULTS = {
  title: "",
  description: "",
  confirmLabel: "Continue",
  cancelLabel: "Cancel",
  destructive: false,
};

/**
 * Promise-based confirmation using shadcn AlertDialog (replaces window.confirm).
 * Render `confirmDialog` once in your component tree.
 *
 * @param {{
 *   title: string;
 *   description?: string;
 *   confirmLabel?: string;
 *   cancelLabel?: string;
 *   destructive?: boolean;
 * }} options
 * @returns {Promise<boolean>}
 */
export function useConfirm() {
  const [state, setState] = useState(() => ({
    ...DEFAULTS,
    open: false,
  }));
  const resolverRef = useRef(null);
  const intentRef = useRef(null);

  const confirm = useCallback((options) => {
    return new Promise((resolve) => {
      resolverRef.current = resolve;
      intentRef.current = null;
      setState((prev) => ({
        ...prev,
        ...DEFAULTS,
        ...options,
        open: true,
      }));
    });
  }, []);

  const onOpenChange = useCallback((next) => {
    if (!next) {
      if (resolverRef.current) {
        const result = intentRef.current === "confirm";
        resolverRef.current(result);
        resolverRef.current = null;
      }
      intentRef.current = null;
    }
    setState((s) => ({ ...s, open: next }));
  }, []);

  const confirmDialog = (
    <AlertDialog open={state.open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{state.title}</AlertDialogTitle>
          {state.description ? (
            <AlertDialogDescription>{state.description}</AlertDialogDescription>
          ) : (
            <AlertDialogDescription className="sr-only">
              {state.title || "Confirm this action."}
            </AlertDialogDescription>
          )}
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            type="button"
            onClick={() => {
              intentRef.current = "cancel";
            }}
          >
            {state.cancelLabel}
          </AlertDialogCancel>
          <AlertDialogAction
            type="button"
            className={
              state.destructive
                ? buttonVariants({ variant: "destructive" })
                : undefined
            }
            onClick={() => {
              intentRef.current = "confirm";
            }}
          >
            {state.confirmLabel}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );

  return { confirm, confirmDialog };
}
