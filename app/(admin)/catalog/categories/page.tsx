"use client";

import { useState, useEffect, useRef } from "react";
import {
    Plus, Search, Trash2, Edit2, X, Filter,
    Image as ImageIcon, RefreshCw
} from "lucide-react";
import { DeleteConfirm } from "@/app/shared/DeleteConfirm";

interface Category {
    id: string;
    code: string;
    name: string;
    mainCategory: string; // The relationship field
    image: string;
    isActive: boolean;
}

export default function CategoriesPage() {
    // --- UI State ---
    const [isAddDrawerOpen, setIsAddDrawerOpen] = useState(false);
    const [isEditDrawerOpen, setIsEditDrawerOpen] = useState(false);
    const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

    // --- Filter State ---
    const [searchQuery, setSearchQuery] = useState("");
    const [mainCatFilter, setMainCatFilter] = useState("all");
    const [statusFilter, setStatusFilter] = useState("all");

    // --- Data State ---
    const [categories, setCategories] = useState<Category[]>([
        { id: "1", code: "CT-001", name: "Smartphones", mainCategory: "Electronics", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=80&h=80&fit=crop", isActive: true },
        { id: "2", code: "CT-002", name: "Men's Wear", mainCategory: "Fashion Trends", image: "https://images.unsplash.com/photo-15162579848b2-767ec29a6652?w=80&h=80&fit=crop", isActive: true },
    ]);

    // Mock data for Main Category selection
    const mainCategoriesList = ["Electronics", "Fashion Trends", "Home Appliances"];

    // --- Form States ---
    const [newName, setNewName] = useState("");
    const [generatedCode, setGeneratedCode] = useState("");
    const [editForm, setEditForm] = useState<Category | null>(null);

    // --- Refs & Image Logic ---
    const fileInputRef = useRef<HTMLInputElement>(null);
    const handleImageUploadTrigger = () => fileInputRef.current?.click();

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file && editForm) {
            const reader = new FileReader();
            reader.onloadend = () => setEditForm({ ...editForm, image: reader.result as string });
            reader.readAsDataURL(file);
        }
    };

    // --- Auto-Code Logic ---
    useEffect(() => {
        if (newName) {
            // Last serial number from database or state
            const lastNumber = 1; // Example

            // Increase serial
            const nextNumber = String(lastNumber + 1).padStart(3, "0");

            // Final Code
            setGeneratedCode(`CT-${nextNumber}`);
        } else {
            setGeneratedCode("");
        }
    }, [newName]);

    // --- Actions ---
    const handleEditOpen = (cat: Category) => {
        setEditForm({ ...cat });
        setIsEditDrawerOpen(true);
    };

    const toggleActive = (id: string) => {
        setCategories(prev => prev.map(c => c.id === id ? { ...c, isActive: !c.isActive } : c));
    };

    const confirmDelete = () => {
        setCategories(prev => prev.filter(c => c.id !== deleteTargetId));
        setDeleteTargetId(null);
    };

    const filteredData = categories.filter(cat => {
        const matchesSearch = cat.name.toLowerCase().includes(searchQuery.toLowerCase()) || cat.code.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesMain = mainCatFilter === "all" || cat.mainCategory === mainCatFilter;
        const matchesStatus = statusFilter === "all" || (statusFilter === "active" ? cat.isActive : !cat.isActive);
        return matchesSearch && matchesMain && matchesStatus;
    });

    return (
        <div className="space-y-6">
            {/* ─── Header ─── */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-[var(--color-text-primary)]">Categories</h1>
                    <p className="text-sm text-[var(--color-text-secondary)]">Manage sub-categories and groupings</p>
                </div>
                <button onClick={() => setIsAddDrawerOpen(true)} className="flex items-center gap-2 rounded-lg bg-[var(--color-brand)] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:opacity-95 transition-all">
                    <Plus size={18} strokeWidth={2.5} /> Add Category
                </button>
            </div>

            {/* ─── Filters ─── */}
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center rounded-xl border border-[var(--color-sidebar-border)] bg-white p-3 shadow-sm">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" size={16} />
                    <input
                        type="text" placeholder="Search..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full rounded-lg bg-[var(--color-bg-base)] py-2 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-[var(--color-brand-muted)]"
                    />
                </div>
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-2 rounded-lg border border-[var(--color-sidebar-border)] px-3 py-2">
                        <Filter size={14} className="text-[var(--color-text-muted)]" />
                        <select className="bg-transparent text-xs font-bold outline-none" value={mainCatFilter} onChange={(e) => setMainCatFilter(e.target.value)}>
                            <option value="all">All Main Categories</option>
                            {mainCategoriesList.map(m => <option key={m} value={m}>{m}</option>)}
                        </select>
                    </div>
                    <div className="flex items-center gap-2 rounded-lg border border-[var(--color-sidebar-border)] px-3 py-2">
                        <select className="bg-transparent text-xs font-bold outline-none" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                            <option value="all">All Status</option>
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* ─── Table ─── */}
            <div className="overflow-hidden rounded-xl border border-[var(--color-sidebar-border)] bg-white shadow-sm">
                <table className="w-full border-collapse text-left text-sm">
                    <thead>
                        <tr className="border-b border-[var(--color-sidebar-border)] bg-[var(--color-bg-base)]/40 text-[10px] font-black uppercase tracking-[0.15em] text-[var(--color-text-muted)]">
                            <th className="px-6 py-4 w-16 text-center">No.</th>
                            <th className="px-6 py-4">Category Name</th>
                            <th className="px-6 py-4 text-[var(--color-brand)]">Code</th>
                            <th className="px-6 py-4">Main Category</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--color-sidebar-border)]">
                        {filteredData.map((cat, index) => (
                            <tr key={cat.id} className="group hover:bg-[var(--color-bg-base)]/30 transition-colors">
                                <td className="px-6 py-4 font-mono text-[var(--color-text-muted)] text-center">{(index + 1).toString().padStart(2, '0')}</td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-4">
                                        <img src={cat.image} className="h-10 w-10 rounded-lg object-cover border border-[var(--color-sidebar-border)]" alt="" />
                                        <span className="font-bold text-[var(--color-text-primary)]">{cat.name}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 font-mono text-[11px] font-bold text-[var(--color-brand)]">{cat.code}</td>
                                <td className="px-6 py-4 font-medium text-[var(--color-text-secondary)]">{cat.mainCategory}</td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-4">
                                        <button onClick={() => toggleActive(cat.id)} className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${cat.isActive ? 'bg-[var(--color-brand)]' : 'bg-slate-200'}`}>
                                            <span className={`h-3.5 w-3.5 rounded-full bg-white transition-transform ${cat.isActive ? 'translate-x-5' : 'translate-x-0.5'}`} />
                                        </button>
                                        <div className="flex gap-1 border-l border-[var(--color-sidebar-border)] pl-3">
                                            <button onClick={() => handleEditOpen(cat)} className="p-2 text-[var(--color-text-muted)] hover:text-[var(--color-brand)]"><Edit2 size={16} /></button>
                                            <button onClick={() => setDeleteTargetId(cat.id)} className="p-2 text-[var(--color-text-muted)] hover:text-[var(--color-danger)]"><Trash2 size={16} /></button>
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
                { isOpen: isAddDrawerOpen, setClose: () => setIsAddDrawerOpen(false), title: "Add Category", type: 'add' },
                { isOpen: isEditDrawerOpen, setClose: () => setIsEditDrawerOpen(false), title: "Edit Category", type: 'edit' }
            ].map((drawer) => (
                drawer.isOpen && (
                    <div key={drawer.type} className="fixed inset-0 z-[100] flex justify-end">
                        <div className="absolute inset-0 bg-black/20 backdrop-blur-sm animate-in fade-in" onClick={drawer.setClose} />
                        <div className="relative h-full w-full max-w-md border-l border-[var(--color-sidebar-border)] bg-white p-8 shadow-2xl animate-in slide-in-from-right duration-500">
                            <div className="flex items-center justify-between mb-10 pb-4 border-b">
                                <h2 className="text-xl font-bold">{drawer.title}</h2>
                                <button onClick={drawer.setClose} className="rounded-full bg-[var(--color-bg-base)] p-2 hover:bg-slate-100 transition-colors"><X size={20} /></button>
                            </div>

                            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                                <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-text-muted)]">Category Name</label>
                                    <input
                                        type="text" value={drawer.type === 'add' ? newName : editForm?.name}
                                        onChange={(e) => drawer.type === 'add' ? setNewName(e.target.value) : setEditForm(prev => prev ? { ...prev, name: e.target.value } : null)}
                                        className="w-full border-b border-[var(--color-sidebar-border)] bg-transparent py-2 text-sm font-bold outline-none focus:border-[var(--color-brand)] transition-colors"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-text-muted)]">System Code</label>
                                    <div className="relative">
                                        <input
                                            type="text" readOnly={drawer.type === 'add'}
                                            value={drawer.type === 'add' ? generatedCode : editForm?.code}
                                            onChange={(e) => drawer.type === 'edit' && setEditForm(prev => prev ? { ...prev, code: e.target.value.toUpperCase() } : null)}
                                            className={`w-full border-b border-[var(--color-sidebar-border)] py-2 text-sm font-mono font-bold text-[var(--color-brand)] outline-none ${drawer.type === 'add' ? 'bg-[var(--color-bg-base)]/40 pl-2' : ''}`}
                                        />
                                        {drawer.type === 'add' && <RefreshCw size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-text-muted)]">Main Category</label>
                                    <select
                                        className="w-full border-b border-[var(--color-sidebar-border)] bg-transparent py-2 text-sm font-bold outline-none focus:border-[var(--color-brand)]"
                                        value={drawer.type === 'add' ? "" : editForm?.mainCategory}
                                        onChange={(e) => drawer.type === 'edit' && setEditForm(prev => prev ? { ...prev, mainCategory: e.target.value } : null)}
                                    >
                                        <option value="" disabled>Select Main Category</option>
                                        {mainCategoriesList.map(m => <option key={m} value={m}>{m}</option>)}
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-text-muted)]">Image</label>
                                    {drawer.type === 'edit' && editForm ? (
                                        <div className="flex items-center gap-4 p-4 rounded-2xl border bg-[var(--color-bg-base)]/30 group">
                                            <div className="relative h-20 w-20 overflow-hidden rounded-xl border">
                                                <img src={editForm.image} className="h-full w-full object-cover group-hover:opacity-50" alt="" />
                                                <div onClick={handleImageUploadTrigger} className="absolute inset-0 flex cursor-pointer items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <ImageIcon size={20} className="text-[var(--color-brand)]" />
                                                </div>
                                            </div>
                                            <button type="button" onClick={handleImageUploadTrigger} className="text-[10px] font-bold text-[var(--color-brand)] uppercase">Change File</button>
                                        </div>
                                    ) : (
                                        <div className="flex aspect-video w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[var(--color-sidebar-border)] bg-[var(--color-bg-base)] hover:border-[var(--color-brand)] cursor-pointer">
                                            <ImageIcon className="text-[var(--color-text-muted)] mb-2" size={32} />
                                            <span className="text-[11px] font-bold text-[var(--color-text-secondary)] uppercase">Upload Category Media</span>
                                        </div>
                                    )}
                                </div>

                                <button className="w-full rounded-xl bg-[var(--color-brand)] py-4 text-sm font-bold text-white shadow-lg hover:brightness-105 active:scale-[0.98] transition-all">
                                    {drawer.type === 'add' ? 'Create Category' : 'Update Category'}
                                </button>
                            </form>
                        </div>
                    </div>
                )
            ))}

            <DeleteConfirm isOpen={!!deleteTargetId} onClose={() => setDeleteTargetId(null)} onConfirm={confirmDelete} title="Delete Category" />
        </div>
    );
}