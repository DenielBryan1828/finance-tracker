"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

type DialogContextValue = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const DialogContext = React.createContext<DialogContextValue | null>(null);

function useDialogContext() {
  const context = React.useContext(DialogContext);
  if (!context) {
    throw new Error("Dialog components must be used within Dialog");
  }

  return context;
}

type DialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
};

export function Dialog({ open, onOpenChange, children }: DialogProps) {
  return <DialogContext.Provider value={{ open, onOpenChange }}>{children}</DialogContext.Provider>;
}

export function DialogTrigger({
  asChild,
  children
}: {
  asChild?: boolean;
  children: React.ReactElement;
}) {
  const { onOpenChange } = useDialogContext();

  if (asChild && React.isValidElement(children)) {
    const element = children as React.ReactElement<{ onClick?: (...args: unknown[]) => void }>;

    return React.cloneElement(element, {
      onClick: (...args: unknown[]) => {
        element.props.onClick?.(...args);
        onOpenChange(true);
      }
    });
  }

  return children;
}

export function DialogPortal({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

export function DialogOverlay({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const { open, onOpenChange } = useDialogContext();

  if (!open) {
    return null;
  }

  return (
    <div
      className={cn("fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm", className)}
      onClick={() => onOpenChange(false)}
      {...props}
    />
  );
}

export function DialogContent({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const { open } = useDialogContext();

  if (!open) {
    return null;
  }

  return (
    <DialogPortal>
      <DialogOverlay />
      <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
        <div
          className={cn("surface-panel w-full max-w-2xl p-6 shadow-2xl", className)}
          onClick={(event) => event.stopPropagation()}
          {...props}
        >
          {children}
        </div>
      </div>
    </DialogPortal>
  );
}

export function DialogHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mb-6 flex flex-col space-y-1.5", className)} {...props} />;
}

export function DialogTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h2 className={cn("text-2xl font-semibold text-white", className)} {...props} />;
}

export function DialogDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("text-sm text-slate-400", className)} {...props} />;
}

export function DialogFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mt-8 flex justify-end gap-3", className)} {...props} />;
}

export function DialogClose({
  asChild,
  children
}: {
  asChild?: boolean;
  children: React.ReactElement;
}) {
  const { onOpenChange } = useDialogContext();

  if (asChild && React.isValidElement(children)) {
    const element = children as React.ReactElement<{ onClick?: (...args: unknown[]) => void }>;

    return React.cloneElement(element, {
      onClick: (...args: unknown[]) => {
        element.props.onClick?.(...args);
        onOpenChange(false);
      }
    });
  }

  return children;
}
