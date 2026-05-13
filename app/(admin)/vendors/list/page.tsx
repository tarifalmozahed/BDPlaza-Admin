"use client";

import { useState } from "react";
import {
    Search, Trash2, Eye, X, Filter,
    User, Store, Mail, Phone, Info,
    ChevronLeft, ChevronRight, Store as ShopIcon,
    Users, CheckCircle2, AlertCircle, Calendar,
    Tag, Package, Edit3, MapPin, CreditCard, FileText, IdCard

} from "lucide-react";
import { DeleteConfirm } from "@/app/shared/DeleteConfirm";

interface Vendor {
    id: string;
    name: string;
    shopName: string;
    email: string;
    phone: string;
    address: string;
    status: "Active" | "Pending" | "Suspended";
    joinedDate: string;
    // --- New Fields ---
    stats: {
        totalOrders: number;
        revenue: number;
        pendingOrders: number;
        totalProducts: number;
        activeProducts: number;
    };
    documents: {
        idCardUrl: string;
        registrationId: string;
    };
    paymentInfo: {
        bankName: string;
        accountNumber: string;
        branch: string;
    };
}

export default function VendorsListPage() {
    // --- UI State ---
    const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);
    const [isViewDrawerOpen, setIsViewDrawerOpen] = useState(false);
    const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

    // --- Filter & Pagination State ---
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    // --- Data State (Mock Data) ---
    const [vendors, setVendors] = useState<Vendor[]>([
        {
            id: "SEL-FE-001",
            name: "Ahmed Ali",
            shopName: "FireGuard Equipments",
            email: "ahmed@fireguard.com",
            phone: "+8801812002201",
            address: "House 45, Road 12, Block C, Banani, Dhaka",
            status: "Active",
            joinedDate: "2026-01-15",
            stats: {
                totalOrders: 156,
                revenue: 450000,
                pendingOrders: 12,
                totalProducts: 45,
                activeProducts: 42
            },
            documents: {
                idCardUrl: "https://via.placeholder.com/150",
                registrationId: "REG-2026-X88"
            },
            paymentInfo: {
                bankName: "City Bank",
                accountNumber: "11029938844001",
                branch: "Banani"
            }
        },
        {
            id: "SEL-FE-002",
            name: "Sumi Akter",
            shopName: "SafeTech Fire Solutions",
            email: "sumi@safetech.com",
            phone: "+8801812002202",
            address: "Plot 10, Sector 7, Uttara, Dhaka",
            status: "Active",
            joinedDate: "2026-02-10",
            stats: {
                totalOrders: 89,
                revenue: 210000,
                pendingOrders: 5,
                totalProducts: 32,
                activeProducts: 30
            },
            documents: {
                idCardUrl: "https://via.placeholder.com/150",
                registrationId: "REG-2026-Y99"
            },
            paymentInfo: {
                bankName: "Dutch Bangla Bank",
                accountNumber: "1029384756",
                branch: "Uttara"
            }
        },
        {
            id: "SEL-FE-003",
            name: "Rahat Khan",
            shopName: "FireShield Industries",
            email: "rahat@fireshield.com",
            phone: "+8801812002203",
            address: "12/A Mirpur Road, Dhanmondi, Dhaka",
            status: "Pending",
            joinedDate: "2026-05-01",
            stats: {
                totalOrders: 0,
                revenue: 0,
                pendingOrders: 0,
                totalProducts: 10,
                activeProducts: 0
            },
            documents: {
                idCardUrl: "https://via.placeholder.com/150",
                registrationId: "REG-2026-Z00"
            },
            paymentInfo: {
                bankName: "Standard Chartered",
                accountNumber: "9988776655",
                branch: "Dhanmondi"
            }
        }
    ]);

    const getStatusStyle = (status: Vendor["status"]) => {
        switch (status) {
            case "Active":
                return "bg-green-100 text-green-600";
            case "Pending":
                return "bg-orange-100 text-orange-600";
            case "Suspended":
                return "bg-red-100 text-red-600";
            default:
                return "bg-gray-100 text-gray-600";
        }
    };

    // --- Actions ---
    const handleViewVendor = (vendor: Vendor) => {
        setSelectedVendor(vendor);
        setIsViewDrawerOpen(true);
    };

    const confirmDelete = () => {
        setVendors(prev => prev.filter(v => v.id !== deleteTargetId));
        setDeleteTargetId(null);
    };

    const handleStatusChange = (id: string, newStatus: Vendor["status"]) => {
        setVendors(prev => prev.map(v => v.id === id ? { ...v, status: newStatus } : v));
    };

    // --- Filter & Pagination Logic ---
    const filteredData = vendors.filter(v => {
        const matchesSearch = v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            v.shopName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            v.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
            v.address.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesStatus = statusFilter === "all" || v.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

    // --- Stats Data ---
    const stats = [
        { label: "Total Vendors", value: vendors.length, icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
        { label: "Active Shops", value: vendors.filter(v => v.status === "Active").length, icon: CheckCircle2, color: "text-green-600", bg: "bg-green-50" },
        { label: "Pending Review", value: vendors.filter(v => v.status === "Pending").length, icon: Clock, color: "text-orange-600", bg: "bg-orange-50" },
        { label: "Suspended", value: vendors.filter(v => v.status === "Suspended").length, icon: AlertCircle, color: "text-red-600", bg: "bg-red-50" },
    ];

    return (
        <div className="space-y-6">
            {/* ─── Header ─── */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-[var(--color-text-primary)]">
                        Vendors Management
                    </h1>
                    <p className="text-sm text-[var(--color-text-secondary)]">
                        Manage seller accounts, shop performance, and approval statuses
                    </p>
                </div>
            </div>

            {/* ─── Stats Cards ─── */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat, idx) => (
                    <div key={idx} className="flex items-center gap-4 rounded-xl border border-[var(--color-sidebar-border)] bg-white p-4 shadow-sm">
                        <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.bg} ${stat.color}`}>
                            <stat.icon size={24} />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-[var(--color-text-secondary)] uppercase tracking-wider">
                                {stat.label}
                            </p>
                            <p className="text-2xl font-black text-[var(--color-text-primary)]">
                                {stat.value}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* ─── Filter Bar ─── */}
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center rounded-xl border border-[var(--color-sidebar-border)] bg-white p-3 shadow-sm">
                <div className="relative flex-1">
                    <Search
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]"
                        size={16}
                    />
                    <input
                        type="text"
                        placeholder="Search Vendor, Shop, Email, Address..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full rounded-lg bg-[var(--color-bg-base)] py-2 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-[var(--color-brand-muted)]"
                    />
                </div>

                <div className="flex items-center gap-2">
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="rounded-lg border border-[var(--color-sidebar-border)] bg-transparent px-4 py-2 text-xs font-bold outline-none cursor-pointer"
                    >
                        <option value="all">All Status</option>
                        <option value="Active">Active</option>
                        <option value="Pending">Pending Approval</option>
                        <option value="Suspended">Suspended</option>
                    </select>
                </div>
            </div>

            {/* ─── Vendors Table ─── */}
            <div className="overflow-x-auto rounded-xl border border-[var(--color-sidebar-border)] bg-white shadow-sm">
                <table className="w-full border-collapse text-left text-sm whitespace-nowrap">
                    <thead>
                        <tr className="border-b border-[var(--color-sidebar-border)] bg-[var(--color-bg-base)]/40 text-[10px] font-black uppercase tracking-widest text-[var(--color-text-muted)]">
                            <th className="px-6 py-4 w-12 text-center">#</th>
                            <th className="px-6 py-4">Vendor & Shop</th>
                            <th className="px-6 py-4">Contact Info</th>
                            <th className="px-6 py-4">Address</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--color-sidebar-border)]">
                        {paginatedData.map((vendor, index) => (
                            <tr key={vendor.id} className="group hover:bg-[var(--color-bg-base)]/30 transition-colors">
                                <td className="px-6 py-4 font-mono text-[var(--color-text-muted)] text-center">
                                    {startIndex + index + 1}
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex flex-col">
                                        <span className="font-bold text-[var(--color-text-primary)]">{vendor.name}</span>
                                        <div className="flex items-center gap-1 text-[10px] text-[var(--color-brand)] font-bold">
                                            <ShopIcon size={12} />
                                            {vendor.shopName}
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex flex-col gap-0.5">
                                        <span className="text-[11px] font-bold text-slate-600">{vendor.email}</span>
                                        <span className="text-[11px] font-mono font-bold text-[var(--color-text-muted)]">{vendor.phone}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-start gap-2 text-[11px] font-medium text-slate-500 max-w-[200px] break-words whitespace-normal">
                                        <MapPin size={12} className="mt-0.5 shrink-0" />
                                        {vendor.address}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <select
                                        value={vendor.status}
                                        onChange={(e) => handleStatusChange(vendor.id, e.target.value as Vendor["status"])}
                                        className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-tighter italic outline-none cursor-pointer border-none transition-all ${getStatusStyle(vendor.status)}`}
                                    >
                                        <option value="Active">Active</option>
                                        <option value="Pending">Pending</option>
                                        <option value="Suspended">Suspended</option>
                                    </select>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button
                                            onClick={() => handleViewVendor(vendor)}
                                            className="p-2 text-slate-400 hover:text-[var(--color-brand)] hover:bg-[var(--color-brand-muted)] rounded-lg transition-all"
                                        >
                                            <Eye size={18} />
                                        </button>
                                        <button
                                            onClick={() => setDeleteTargetId(vendor.id)}
                                            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* ─── Pagination ─── */}
            {totalPages > 1 && (
                <div className="flex items-center justify-between px-2 text-sm text-[var(--color-text-secondary)]">
                    <div>
                        Showing <span className="font-bold text-[var(--color-text-primary)]">{startIndex + 1}</span> to <span className="font-bold text-[var(--color-text-primary)]">{Math.min(startIndex + itemsPerPage, filteredData.length)}</span> of <span className="font-bold text-[var(--color-text-primary)]">{filteredData.length}</span> entries
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--color-sidebar-border)] bg-white hover:bg-[var(--color-bg-base)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            <ChevronLeft size={16} />
                        </button>
                        <button
                            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                            disabled={currentPage === totalPages}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--color-sidebar-border)] bg-white hover:bg-[var(--color-bg-base)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            <ChevronRight size={16} />
                        </button>
                    </div>
                </div>
            )}

            {/* ─── View Vendor Drawer ─── */}
            {isViewDrawerOpen && selectedVendor && (
                <div className="fixed inset-0 z-[100] flex justify-end">
                    <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setIsViewDrawerOpen(false)} />
                    <div className="relative h-full w-full max-w-lg border-l bg-white p-8 shadow-2xl animate-in slide-in-from-right duration-500 overflow-y-auto">
                        <div className="flex items-center justify-between mb-8 pb-4 border-b">
                            <div>
                                <h2 className="text-xl font-bold text-slate-900">Vendor Profile</h2>
                                <span className="font-mono text-xs font-bold text-[var(--color-brand)]">{selectedVendor.id}</span>
                            </div>
                            <button onClick={() => setIsViewDrawerOpen(false)} className="rounded-full bg-[var(--color-bg-base)] p-2 hover:bg-slate-100 transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="space-y-8">
                            <div className="space-y-4">
                                <h3 className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                                    <User size={14} /> Personal Information
                                </h3>
                                <div className="rounded-2xl border border-[var(--color-sidebar-border)] bg-[var(--color-bg-base)]/20 p-4">
                                    <p className="text-sm font-bold text-[var(--color-text-primary)]">{selectedVendor.name}</p>
                                    <div className="mt-2 flex flex-col gap-1 text-[11px] text-[var(--color-text-secondary)]">
                                        <span className="flex items-center gap-2"><Mail size={12} /> {selectedVendor.email}</span>
                                        <span className="flex items-center gap-2"><Phone size={12} /> {selectedVendor.phone}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                                    <Store size={14} /> Shop & Order Stats
                                </h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="rounded-2xl border border-[var(--color-sidebar-border)] p-4">
                                        <p className="text-[10px] font-bold text-slate-400 uppercase">Shop Name</p>
                                        <p className="text-xs font-bold text-slate-700">{selectedVendor.shopName}</p>
                                        <p className="mt-2 text-[10px] font-bold text-slate-400 uppercase">Joined</p>
                                        <p className="text-xs font-bold text-slate-700">{selectedVendor.joinedDate}</p>
                                    </div>
                                    <div className="rounded-2xl bg-slate-900 p-4 text-white">
                                        <div className="flex justify-between items-center mb-2 pb-2 border-b border-white/10">
                                            <span className="text-[10px] text-slate-400 uppercase">Revenue</span>
                                            <span className="text-xs font-black text-[var(--color-brand)]">৳{selectedVendor.stats.revenue.toLocaleString()}</span>
                                        </div>
                                        <div className="space-y-1">
                                            <div className="flex justify-between text-[10px]">
                                                <span className="text-slate-400">Orders</span>
                                                <span className="font-bold">{selectedVendor.stats.totalOrders}</span>
                                            </div>
                                            <div className="flex justify-between text-[10px]">
                                                <span className="text-slate-400">Pending</span>
                                                <span className="font-bold text-orange-400">{selectedVendor.stats.pendingOrders}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                                    <Package size={14} /> Product Information
                                </h3>
                                <div className="rounded-2xl border border-[var(--color-sidebar-border)] p-4 flex justify-around items-center bg-[var(--color-bg-base)]/10">
                                    <div className="text-center">
                                        <p className="text-[10px] font-bold text-slate-400 uppercase">Total</p>
                                        <p className="text-lg font-black text-slate-700">{selectedVendor.stats.totalProducts}</p>
                                    </div>
                                    <div className="h-8 w-px bg-slate-200" />
                                    <div className="text-center">
                                        <p className="text-[10px] font-bold text-slate-400 uppercase">Active</p>
                                        <p className="text-lg font-black text-green-600">{selectedVendor.stats.activeProducts}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                                    <CreditCard size={14} /> Payment & Billing
                                </h3>
                                <div className="rounded-2xl border border-[var(--color-sidebar-border)] p-4 space-y-3">
                                    <div className="flex justify-between items-center">
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Bank Name</span>
                                        <span className="text-xs font-bold text-slate-700">{selectedVendor.paymentInfo.bankName}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Account #</span>
                                        <span className="text-xs font-mono font-bold text-slate-700">{selectedVendor.paymentInfo.accountNumber}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Branch</span>
                                        <span className="text-xs font-bold text-slate-700">{selectedVendor.paymentInfo.branch}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                                    <MapPin size={14} /> Business Address
                                </h3>
                                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
                                    <p className="text-xs leading-relaxed text-slate-600">
                                        {selectedVendor.address}
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                                    <Info size={14} /> Verification Documents
                                </h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="rounded-2xl border border-dashed border-slate-300 p-3 flex flex-col items-center gap-2 bg-slate-50">
                                        <p className="text-[9px] font-bold text-slate-400 uppercase">ID Card / NID</p>
                                        <div className="h-20 w-full rounded-lg bg-slate-200 animate-pulse flex items-center justify-center">
                                            <IdCard size={24} className="text-slate-400" />
                                        </div>
                                        <button className="text-[10px] font-black uppercase text-[var(--color-brand)] hover:underline">View Document</button>
                                    </div>

                                    <div className="rounded-2xl border border-dashed border-slate-300 p-3 flex flex-col items-center gap-2 bg-slate-50">
                                        <p className="text-[9px] font-bold text-slate-400 uppercase">Trade License / NID</p>
                                        <div className="h-20 w-full rounded-lg bg-slate-200 animate-pulse flex items-center justify-center">
                                            <FileText size={24} className="text-slate-400" />
                                        </div>
                                        <button className="text-[10px] font-black uppercase text-[var(--color-brand)] hover:underline">View Document</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* ─── Delete Confirm ─── */}
            <DeleteConfirm
                isOpen={!!deleteTargetId}
                onClose={() => setDeleteTargetId(null)}
                onConfirm={confirmDelete}
                title="Remove Vendor Account"
            />
        </div>
    );
}

// Add a simple Clock icon since I used it but it might not be in the initial lucide-react import list
const Clock = ({ size }: { size: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
);
