"use client";

import { X, CheckCircle2, ArrowRight, ShieldCheck, Store, Circle } from "lucide-react";

interface OrderApproveModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    orderNo: string;
    sellerName: string;
}

export function OrderApproveModal({
    isOpen,
    onClose,
    onConfirm,
    orderNo,
    sellerName
}: OrderApproveModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-300"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className="relative w-full max-w-md overflow-hidden rounded-[2rem] bg-white shadow-2xl animate-in zoom-in-95 duration-200">

                {/* Visual Header */}
                <div className="bg-[var(--color-brand)] p-8 text-center text-white">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
                        <ShieldCheck size={32} strokeWidth={1.5} />
                    </div>
                    <h3 className="text-xl font-bold">Approve Order</h3>
                    <p className="mt-1 text-sm text-white/80 font-medium">Verify and transmit to seller</p>
                </div>

                <div className="p-8">
                    <div className="space-y-6">
                        {/* Status Flow Illustration */}
                        <div className="flex items-center justify-between rounded-2xl border border-[var(--color-sidebar-border)] bg-[var(--color-bg-base)]/50 p-4">
                            <div className="flex flex-col items-center gap-1">
                                <div className="rounded-full bg-blue-100 p-2 text-blue-600">
                                    <CheckCircle2 size={16} />
                                </div>
                                <span className="text-[10px] font-bold uppercase text-[var(--color-text-muted)] tracking-tighter">Admin</span>
                            </div>

                            <ArrowRight className="text-[var(--color-text-muted)] animate-pulse" size={16} />

                            <div className="flex flex-col items-center gap-1">
                                <div className="rounded-full bg-orange-100 p-2 text-orange-600">
                                    <Store size={16} />
                                </div>
                                <span className="text-[10px] font-bold uppercase text-[var(--color-text-muted)] tracking-tighter">Seller</span>
                            </div>
                        </div>

                        {/* Confirmation Text */}
                        <div className="space-y-2 text-center">
                            <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                                You are about to approve <span className="font-bold text-[var(--color-brand)]">{orderNo}</span>.
                                This will notify <span className="font-bold text-[var(--color-text-primary)]">{sellerName}</span> to begin processing and shipment.
                            </p>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col gap-3">
                            <button
                                onClick={onConfirm}
                                className="w-full rounded-xl bg-[var(--color-brand)] py-4 text-sm font-black uppercase tracking-widest text-white shadow-lg shadow-[var(--color-brand-muted)] hover:brightness-105 active:scale-[0.98] transition-all"
                            >
                                Confirm & Transfer
                            </button>
                            <button
                                onClick={onClose}
                                className="w-full py-2 text-xs font-bold text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors"
                            >
                                Not now, go back
                            </button>
                        </div>
                    </div>
                </div>

                {/* Close Icon (Top Right) */}
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 rounded-full bg-white/10 p-1 text-white/50 hover:bg-white/20 hover:text-white transition-colors"
                >
                    <X size={18} />
                </button>
            </div>
        </div>
    );
}