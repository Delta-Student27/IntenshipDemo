import { Link } from "react-router-dom";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({
  isOpen,
  onClose,
}: MobileMenuProps) {
  if (!isOpen) return null;

  return (
    <>
      <div
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/40"
      />

      <div className="fixed left-0 top-0 z-50 h-screen w-72 bg-white shadow-lg">
        <div className="flex items-center justify-between border-b p-4">
          <h2 className="font-bold">Menu</h2>

          <button
            onClick={onClose}
            className="text-xl"
          >
            ✕
          </button>
        </div>

        <nav className="flex flex-col gap-4 p-4">
          <Link
            to="/"
            onClick={onClose}
            className="font-medium"
          >
            Home
          </Link>

          <Link
            to="/colleges"
            onClick={onClose}
            className="font-medium"
          >
            Colleges
          </Link>

          <Link
            to="/compare"
            onClick={onClose}
            className="font-medium"
          >
            Compare
          </Link>

          <Link
            to="/saved"
            onClick={onClose}
            className="font-medium"
          >
            Saved
          </Link>

          <Link
            to="/login"
            onClick={onClose}
            className="font-medium"
          >
            Login
          </Link>
        </nav>
      </div>
    </>
  );
}