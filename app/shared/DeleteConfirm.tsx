"use client";

import { Trash2, AlertCircle } from "lucide-react";

interface DeleteConfirmProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title?: string;
    message?: string;
}

export function DeleteConfirm({
    isOpen,
    onClose,
    onConfirm,
    title = "Delete Item",
    message = "Are you sure you want to delete this? This action cannot be undone."
}: DeleteConfirmProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={onClose} />
            <div className="relative w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl animate-in zoom-in-95 duration-200">
                <div className="flex items-center gap-3 text-[var(--color-danger)] mb-4">
                    <div className="rounded-full bg-red-50 p-2">
                        <AlertCircle size={20} />
                    </div>
                    <h3 className="font-bold text-[var(--color-text-primary)]">{title}</h3>
                </div>
                <p className="text-sm text-[var(--color-text-secondary)] mb-6">{message}</p>
                <div className="flex gap-3">
                    <button
                        onClick={onClose}
                        className="flex-1 rounded-lg bg-[var(--color-bg-base)] py-2 text-sm font-bold text-[var(--color-text-secondary)] hover:bg-gray-300"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={() => { onConfirm(); onClose(); }}
                        className="flex-1 rounded-lg bg-red-600 py-2 text-sm font-bold text-white hover:bg-red-700 transition-opacity"
                    >
                        Confirm Delete
                    </button>
                </div>
            </div>
        </div>
    );
}