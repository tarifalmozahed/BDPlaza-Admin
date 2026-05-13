"use client";

import { useState } from "react";
import {
    Plus, Search, Trash2, Edit2, X, Filter
} from "lucide-react";
import { DeleteConfirm } from "@/app/shared/DeleteConfirm";

interface Unit {
    id: string;
    name: string;
    shortName: string;
    isActive: boolean;
}

export default function UnitsPage() {
    // --- UI State ---
    const [isAddDrawerOpen, setIsAddDrawerOpen] = useState(false);
    const [isEditDrawerOpen, setIsEditDrawerOpen] = useState(false);
    const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

    // --- Filter State ---
    const [searchQuery, setSearchQuery] = useState("");

    // --- Data State ---
    const [units, setUnits] = useState<Unit[]>([
        { id: "1", name: "Kilogram", shortName: "kg", isActive: true },
        { id: "2", name: "Pieces", shortName: "pcs", isActive: true },
        { id: "3", name: "Litre", shortName: "ltr", isActive: true },
        { id: "4", name: "Meter", shortName: "m", isActive: false },
    ]);

    // --- Form States ---
    const [addForm, setAddForm] = useState({ name: "", shortName: "" });
    const [editForm, setEditForm] = useState<Unit | null>(null);

    // --- Actions ---
    const handleEditOpen = (unit: Unit) => {
        setEditForm({ ...unit });
        setIsEditDrawerOpen(true);
    };

    const toggleActive = (id: string) => {
        setUnits(prev => prev.map(u => u.id === id ? { ...u, isActive: !u.isActive } : u));
    };

    const confirmDelete = () => {
        setUnits(prev => prev.filter(u => u.id !== deleteTargetId));
        setDeleteTargetId(null);
    };

    const filteredData = units.filter(unit =>
        unit.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        unit.shortName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-6">
            {/* ─── Header ─── */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-[var(--color-text-primary)]">Measurement Units</h1>
                    <p className="text-sm text-[var(--color-text-secondary)]">Manage units for product quantities</p>
                </div>
                <button
                    onClick={() => setIsAddDrawerOpen(true)}
                    className="flex items-center gap-2 rounded-lg bg-[var(--color-brand)] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:opacity-95 transition-all"
                >
                    <Plus size={18} strokeWidth={2.5} /> Add Unit
                </button>
            </div>

            {/* ─── Filter ─── */}
            <div className="flex rounded-xl border border-[var(--color-sidebar-border)] bg-white p-3 shadow-sm">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" size={16} />
                    <input
                        type="text"
                        placeholder="Search units (e.g. Kilogram, kg)..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full rounded-lg bg-[var(--color-bg-base)] py-2 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-[var(--color-brand-muted)]"
                    />
                </div>
            </div>

            {/* ─── Table ─── */}
            <div className="overflow-hidden rounded-xl border border-[var(--color-sidebar-border)] bg-white shadow-sm">
                <table className="w-full border-collapse text-left text-sm">
                    <thead>
                        <tr className="border-b border-[var(--color-sidebar-border)] bg-[var(--color-bg-base)]/40 text-[10px] font-black uppercase tracking-[0.15em] text-[var(--color-text-muted)]">
                            <th className="px-6 py-4 w-16 text-center">No.</th>
                            <th className="px-6 py-4">Unit Name</th>
                            <th className="px-6 py-4">Short Name</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--color-sidebar-border)]">
                        {filteredData.map((unit, index) => (
                            <tr key={unit.id} className="group hover:bg-[var(--color-bg-base)]/30 transition-colors">
                                <td className="px-6 py-4 font-mono text-[var(--color-text-muted)] text-center">
                                    {(index + 1).toString().padStart(2, '0')}
                                </td>
                                <td className="px-6 py-4 font-bold text-[var(--color-text-primary)]">
                                    {unit.name}
                                </td>
                                <td className="px-6 py-4">
                                    <span className="rounded-md bg-[var(--color-bg-base)] px-2 py-1 font-mono text-[11px] font-black text-[var(--color-brand)] border border-[var(--color-sidebar-border)]">
                                        {unit.shortName}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-4">
                                        <button
                                            onClick={() => toggleActive(unit.id)}
                                            className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${unit.isActive ? 'bg-[var(--color-brand)]' : 'bg-slate-200'}`}
                                        >
                                            <span className={`h-3.5 w-3.5 rounded-full bg-white transition-transform ${unit.isActive ? 'translate-x-5' : 'translate-x-0.5'}`} />
                                        </button>
                                        <div className="flex gap-1 border-l border-[var(--color-sidebar-border)] pl-3">
                                            <button onClick={() => handleEditOpen(unit)} className="p-2 text-[var(--color-text-muted)] hover:text-[var(--color-brand)] transition-colors">
                                                <Edit2 size={16} />
                                            </button>
                                            <button onClick={() => setDeleteTargetId(unit.id)} className="p-2 text-[var(--color-text-muted)] hover:text-[var(--color-danger)] transition-colors">
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* ─── DRAWERS ─── */}
            {[
                { isOpen: isAddDrawerOpen, setClose: () => setIsAddDrawerOpen(false), title: "Add New Unit", type: 'add' },
                { isOpen: isEditDrawerOpen, setClose: () => setIsEditDrawerOpen(false), title: "Edit Unit", type: 'edit' }
            ].map((drawer) => (
                drawer.isOpen && (
                    <div key={drawer.type} className="fixed inset-0 z-[100] flex justify-end">
                        <div className="absolute inset-0 bg-black/20 backdrop-blur-sm animate-in fade-in" onClick={drawer.setClose} />
                        <div className="relative h-full w-full max-w-md border-l border-[var(--color-sidebar-border)] bg-white p-8 shadow-2xl animate-in slide-in-from-right duration-500">
                            <div className="flex items-center justify-between mb-10 pb-4 border-b">
                                <h2 className="text-xl font-bold text-[var(--color-text-primary)]">{drawer.title}</h2>
                                <button onClick={drawer.setClose} className="rounded-full bg-[var(--color-bg-base)] p-2 hover:bg-slate-100 transition-colors">
                                    <X size={20} />
                                </button>
                            </div>

                            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-text-muted)]">Unit Name</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Kilogram"
                                        value={drawer.type === 'add' ? addForm.name : editForm?.name}
                                        onChange={(e) => drawer.type === 'add'
                                            ? setAddForm({ ...addForm, name: e.target.value })
                                            : setEditForm(prev => prev ? { ...prev, name: e.target.value } : null)}
                                        className="w-full border-b border-[var(--color-sidebar-border)] bg-transparent py-2 text-sm font-bold text-[var(--color-text-primary)] outline-none focus:border-[var(--color-brand)] transition-colors"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-text-muted)]">Short Name / Symbol</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. kg"
                                        value={drawer.type === 'add' ? addForm.shortName : editForm?.shortName}
                                        onChange={(e) => drawer.type === 'add'
                                            ? setAddForm({ ...addForm, shortName: e.target.value })
                                            : setEditForm(prev => prev ? { ...prev, shortName: e.target.value } : null)}
                                        className="w-full border-b border-[var(--color-sidebar-border)] bg-transparent py-2 text-sm font-mono font-bold text-[var(--color-brand)] outline-none focus:border-[var(--color-brand)] transition-colors"
                                    />
                                </div>

                                <button className="w-full rounded-xl bg-[var(--color-brand)] py-4 text-sm font-bold text-white shadow-lg shadow-[var(--color-brand-muted)] hover:brightness-105 active:scale-[0.98] transition-all">
                                    {drawer.type === 'add' ? 'Save Unit' : 'Update Unit'}
                                </button>
                            </form>
                        </div>
                    </div>
                )
            ))}

            <DeleteConfirm
                isOpen={!!deleteTargetId}
                onClose={() => setDeleteTargetId(null)}
                onConfirm={confirmDelete}
                title="Delete Unit"
                message="Are you sure? Products using this unit will need to be updated."
            />
        </div>
    );
}