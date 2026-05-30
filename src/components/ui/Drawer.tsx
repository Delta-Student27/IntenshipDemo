import type { ReactNode } from "react";

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

export default function Drawer({
  isOpen,
  onClose,
  children,
}: DrawerProps) {
  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/40"
        />
      )}

      <div
        className={`fixed right-0 top-0 h-screen w-80 bg-white shadow-lg transition-transform duration-300 ${
          isOpen
            ? "translate-x-0"
            : "translate-x-full"
        }`}
      >
        <div className="p-4">
          <button
            onClick={onClose}
            className="mb-4 rounded-lg bg-gray-200 px-3 py-2"
          >
            Close
          </button>

          {children}
        </div>
      </div>
    </>
  );
}