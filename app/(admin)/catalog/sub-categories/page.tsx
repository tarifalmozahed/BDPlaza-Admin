"use client";

import { useState, useEffect, useRef } from "react";
import {
    Plus, Search, Trash2, Edit2, X, Filter,
    Image as ImageIcon, RefreshCw
} from "lucide-react";
import { DeleteConfirm } from "@/app/shared/DeleteConfirm";

interface SubCategory {
    id: string;
    code: string;
    name: string;
    category: string;
    mainCategory: string;
    image: string;
    isActive: boolean;
}

export default function SubCategoriesPage() {
    // --- UI State ---
    const [isAddDrawerOpen, setIsAddDrawerOpen] = useState(false);
    const [isEditDrawerOpen, setIsEditDrawerOpen] = useState(false);
    const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

    // --- Filter State ---
    const [searchQuery, setSearchQuery] = useState("");
    const [mainCatFilter, setMainCatFilter] = useState("all");
    const [catFilter, setCatFilter] = useState("all");
    const [statusFilter, setStatusFilter] = useState("all");

    // --- Data State ---
    const [subCategories, setSubCategories] = useState<SubCategory[]>([
        { id: "1", code: "SCT-001", name: "iPhone 15 Series", category: "Smartphones", mainCategory: "Electronics", image: "https://images.unsplash.com/photo-1696446701796-da61225697cc?w=80&h=80&fit=crop", isActive: true },
        { id: "2", code: "SCT-002", name: "Casual Shirts", category: "Men's Wear", mainCategory: "Fashion Trends", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=80&h=80&fit=crop", isActive: true },
    ]);

    // Mock relational data
    const mainCategoriesList = ["Electronics", "Fashion Trends", "Home Appliances"];
    const categoriesMap: Record<string, string[]> = {
        "Electronics": ["Smartphones", "Laptops", "Audio"],
        "Fashion Trends": ["Men's Wear", "Women's Wear", "Accessories"],
        "Home Appliances": ["Kitchen", "Cleaning", "Climate Control"]
    };

    // --- Form States ---
    const [newName, setNewName] = useState("");
    const [generatedCode, setGeneratedCode] = useState("");
    const [selectedMain, setSelectedMain] = useState("");
    const [editForm, setEditForm] = useState<SubCategory | null>(null);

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
            setGeneratedCode(`SCT-${nextNumber}`);
        } else {
            setGeneratedCode("");
        }
    }, [newName]);

    // --- Actions ---
    const handleEditOpen = (sub: SubCategory) => {
        setEditForm({ ...sub });
        setIsEditDrawerOpen(true);
    };

    const toggleActive = (id: string) => {
        setSubCategories(prev => prev.map(s => s.id === id ? { ...s, isActive: !s.isActive } : s));
    };

    const confirmDelete = () => {
        setSubCategories(prev => prev.filter(s => s.id !== deleteTargetId));
        setDeleteTargetId(null);
    };

    const filteredData = subCategories.filter(sub => {
        const matchesSearch = sub.name.toLowerCase().includes(searchQuery.toLowerCase()) || sub.code.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesMain = mainCatFilter === "all" || sub.mainCategory === mainCatFilter;
        const matchesCat = catFilter === "all" || sub.category === catFilter;
        const matchesStatus = statusFilter === "all" || (statusFilter === "active" ? sub.isActive : !sub.isActive);
        return matchesSearch && matchesMain && matchesCat && matchesStatus;
    });

    return (
        <div className="space-y-6">
            {/* ─── Header ─── */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-[var(--color-text-primary)]">Sub-Categories</h1>
                    <p className="text-sm text-[var(--color-text-secondary)]">Deep-level product classification</p>
                </div>
                <button onClick={() => setIsAddDrawerOpen(true)} className="flex items-center gap-2 rounded-lg bg-[var(--color-brand)] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:opacity-95 transition-all">
                    <Plus size={18} strokeWidth={2.5} /> Add Sub-Category
                </button>
            </div>

            {/* ─── Filters ─── */}
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center rounded-xl border border-[var(--color-sidebar-border)] bg-white p-3 shadow-sm">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" size={16} />
                    <input
                        type="text" placeholder="Search sub-categories..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full rounded-lg bg-[var(--color-bg-base)] py-2 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-[var(--color-brand-muted)]"
                    />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    <select className="rounded-lg border border-[var(--color-sidebar-border)] bg-transparent px-3 py-2 text-xs font-bold outline-none" value={mainCatFilter} onChange={(e) => setMainCatFilter(e.target.value)}>
                        <option value="all">All Main</option>
                        {mainCategoriesList.map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                    <select className="rounded-lg border border-[var(--color-sidebar-border)] bg-transparent px-3 py-2 text-xs font-bold outline-none" value={catFilter} onChange={(e) => setCatFilter(e.target.value)}>
                        <option value="all">All Category</option>
                        {Object.values(categoriesMap).flat().map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <select className="rounded-lg border border-[var(--color-sidebar-border)] bg-transparent px-3 py-2 text-xs font-bold outline-none" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                        <option value="all">Status</option>
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                    </select>
                </div>
            </div>

            {/* ─── Table ─── */}
            <div className="overflow-hidden rounded-xl border border-[var(--color-sidebar-border)] bg-white shadow-sm">
                <table className="w-full border-collapse text-left text-sm">
                    <thead>
                        <tr className="border-b border-[var(--color-sidebar-border)] bg-[var(--color-bg-base)]/40 text-[10px] font-black uppercase tracking-[0.15em] text-[var(--color-text-muted)]">
                            <th className="px-6 py-4 w-16 text-center">No.</th>
                            <th className="px-6 py-4">Sub-Category Name</th>
                            <th className="px-6 py-4">Code</th>
                            <th className="px-6 py-4">Category</th>
                            <th className="px-6 py-4">Main Category</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--color-sidebar-border)]">
                        {filteredData.map((sub, index) => (
                            <tr key={sub.id} className="group hover:bg-[var(--color-bg-base)]/30 transition-colors">
                                <td className="px-6 py-4 font-mono text-[var(--color-text-muted)] text-center">{(index + 1).toString().padStart(2, '0')}</td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-4">
                                        <img src={sub.image} className="h-10 w-10 rounded-lg object-cover border border-[var(--color-sidebar-border)]" alt="" />
                                        <span className="font-bold text-[var(--color-text-primary)]">{sub.name}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 font-mono text-[11px] font-bold text-[var(--color-brand)]">{sub.code}</td>
                                <td className="px-6 py-4 font-medium text-[var(--color-text-secondary)]">{sub.category}</td>
                                <td className="px-6 py-4 font-medium text-[var(--color-text-muted)]">{sub.mainCategory}</td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-4">
                                        <button onClick={() => toggleActive(sub.id)} className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${sub.isActive ? 'bg-[var(--color-brand)]' : 'bg-slate-200'}`}>
                                            <span className={`h-3.5 w-3.5 rounded-full bg-white transition-transform ${sub.isActive ? 'translate-x-5' : 'translate-x-0.5'}`} />
                                        </button>
                                        <div className="flex gap-1 border-l border-[var(--color-sidebar-border)] pl-3">
                                            <button onClick={() => handleEditOpen(sub)} className="p-2 text-[var(--color-text-muted)] hover:text-[var(--color-brand)]"><Edit2 size={16} /></button>
                                            <button onClick={() => setDeleteTargetId(sub.id)} className="p-2 text-[var(--color-text-muted)] hover:text-[var(--color-danger)]"><Trash2 size={16} /></button>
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
                { isOpen: isAddDrawerOpen, setClose: () => setIsAddDrawerOpen(false), title: "Add Sub-Category", type: 'add' },
                { isOpen: isEditDrawerOpen, setClose: () => setIsEditDrawerOpen(false), title: "Edit Sub-Category", type: 'edit' }
            ].map((drawer) => (
                drawer.isOpen && (
                    <div key={drawer.type} className="fixed inset-0 z-[100] flex justify-end">
                        <div className="absolute inset-0 bg-black/20 backdrop-blur-sm animate-in fade-in" onClick={drawer.setClose} />
                        <div className="relative h-full w-full max-w-md border-l border-[var(--color-sidebar-border)] bg-white p-8 shadow-2xl animate-in slide-in-from-right duration-500 overflow-y-auto">
                            <div className="flex items-center justify-between mb-10 pb-4 border-b">
                                <h2 className="text-xl font-bold">{drawer.title}</h2>
                                <button onClick={drawer.setClose} className="rounded-full bg-[var(--color-bg-base)] p-2 hover:bg-slate-100 transition-colors"><X size={20} /></button>
                            </div>

                            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                                <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-text-muted)]">Sub-Category Name</label>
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

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-text-muted)]">Main Category</label>
                                        <select
                                            className="w-full border-b border-[var(--color-sidebar-border)] bg-transparent py-2 text-sm font-bold outline-none focus:border-[var(--color-brand)]"
                                            value={drawer.type === 'add' ? selectedMain : editForm?.mainCategory}
                                            onChange={(e) => {
                                                if (drawer.type === 'add') setSelectedMain(e.target.value);
                                                else setEditForm(prev => prev ? { ...prev, mainCategory: e.target.value, category: "" } : null);
                                            }}
                                        >
                                            <option value="" disabled>Select Main</option>
                                            {mainCategoriesList.map(m => <option key={m} value={m}>{m}</option>)}
                                        </select>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-text-muted)]">Category</label>
                                        <select
                                            className="w-full border-b border-[var(--color-sidebar-border)] bg-transparent py-2 text-sm font-bold outline-none focus:border-[var(--color-brand)]"
                                            value={drawer.type === 'add' ? "" : editForm?.category}
                                            onChange={(e) => drawer.type === 'edit' && setEditForm(prev => prev ? { ...prev, category: e.target.value } : null)}
                                            disabled={drawer.type === 'add' ? !selectedMain : !editForm?.mainCategory}
                                        >
                                            <option value="" disabled>Select Category</option>
                                            {(categoriesMap[drawer.type === 'add' ? selectedMain : editForm?.mainCategory || ""] || []).map(c => (
                                                <option key={c} value={c}>{c}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-text-muted)]">Image Asset</label>
                                    {drawer.type === 'edit' && editForm ? (
                                        <div className="flex items-center gap-4 p-4 rounded-2xl border bg-[var(--color-bg-base)]/30 group">
                                            <div className="relative h-20 w-20 overflow-hidden rounded-xl border">
                                                <img src={editForm.image} className="h-full w-full object-cover group-hover:opacity-50" alt="" />
                                                <div onClick={handleImageUploadTrigger} className="absolute inset-0 flex cursor-pointer items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <ImageIcon size={20} className="text-[var(--color-brand)]" />
                                                </div>
                                            </div>
                                            <button type="button" onClick={handleImageUploadTrigger} className="text-[10px] font-bold text-[var(--color-brand)] uppercase">Update File</button>
                                        </div>
                                    ) : (
                                        <div className="flex aspect-video w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[var(--color-sidebar-border)] bg-[var(--color-bg-base)] hover:border-[var(--color-brand)] cursor-pointer">
                                            <ImageIcon className="text-[var(--color-text-muted)] mb-2" size={32} />
                                            <span className="text-[11px] font-bold text-[var(--color-text-secondary)] uppercase">Upload Media</span>
                                        </div>
                                    )}
                                </div>

                                <button className="w-full rounded-xl bg-[var(--color-brand)] py-4 text-sm font-bold text-white shadow-lg hover:brightness-105 active:scale-[0.98] transition-all">
                                    {drawer.type === 'add' ? 'Create Sub-Category' : 'Update Sub-Category'}
                                </button>
                            </form>
                        </div>
                    </div>
                )
            ))}

            <DeleteConfirm isOpen={!!deleteTargetId} onClose={() => setDeleteTargetId(null)} onConfirm={confirmDelete} title="Delete Sub-Category" />
        </div>
    );
}