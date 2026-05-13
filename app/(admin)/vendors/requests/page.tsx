"use client";

import { useState } from "react";
import {
    Search, Trash2, Eye, X, Filter,
    User, Store, Mail, Phone, Info,
    CheckCircle2, AlertCircle, Calendar,
    FileText, IdCard, MessageCircle, Clock,
    PauseCircle, XCircle, ChevronLeft, ChevronRight,
    ExternalLink
} from "lucide-react";
import { DeleteConfirm } from "@/app/shared/DeleteConfirm";

interface VendorRequest {
    id: string;
    name: string;
    shopName: string;
    email: string;
    whatsapp: string;
    tradeLicenseUrl: string;
    status: "Pending" | "On Hold" | "Rejected" | "Approved";
    date: string;
    description: string;
}

export default function VendorRequestsPage() {
    // --- UI State ---
    const [selectedRequest, setSelectedRequest] = useState<VendorRequest | null>(null);
    const [isViewDrawerOpen, setIsViewDrawerOpen] = useState(false);
    const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

    // --- Filter & Pagination State ---
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    // --- Data State (Mock Data) ---
    const [requests, setRequests] = useState<VendorRequest[]>([
        {
            id: "REQ-001",
            name: "Tanvir Hossain",
            shopName: "Tanvir Safety Store",
            email: "tanvir.safety@gmail.com",
            whatsapp: "+8801711223344",
            tradeLicenseUrl: "#",
            status: "Pending",
            date: "2026-05-12 10:30",
            description: "We are a local distributor of fire safety equipment in Gazipur."
        },
        {
            id: "REQ-002",
            name: "Mariya Sultana",
            shopName: "Urban Safety Solutions",
            email: "mariya.u@outlook.com",
            whatsapp: "+8801811556677",
            tradeLicenseUrl: "#",
            status: "On Hold",
            date: "2026-05-11 14:20",
            description: "Awaiting clarification on warehouse address."
        },
        {
            id: "REQ-003",
            name: "Jahidul Islam",
            shopName: "FireGuard Pro",
            email: "jahid.fire@yahoo.com",
            whatsapp: "+8801911889900",
            tradeLicenseUrl: "#",
            status: "Pending",
            date: "2026-05-13 09:15",
            description: "Requesting to sell imported smoke detectors."
        },
        {
            id: "REQ-004",
            name: "Nusrat Jahan",
            shopName: "Jahan Safety Gears",
            email: "nusrat.j@gmail.com",
            whatsapp: "+8801511443322",
            tradeLicenseUrl: "#",
            status: "Rejected",
            date: "2026-05-10 16:45",
            description: "Incomplete documentation provided."
        },
        {
            id: "REQ-005",
            name: "Sabbir Rahman",
            shopName: "Sabbir Fire Tech",
            email: "sabbir.tech@gmail.com",
            whatsapp: "+8801311667788",
            tradeLicenseUrl: "#",
            status: "Pending",
            date: "2026-05-13 11:50",
            description: "Certified fire safety engineer opening a shop."
        }
    ]);

    const getStatusStyle = (status: VendorRequest["status"]) => {
        switch (status) {
            case "Pending":
                return "bg-blue-100 text-blue-600";
            case "On Hold":
                return "bg-orange-100 text-orange-600";
            case "Rejected":
                return "bg-red-100 text-red-600";
            case "Approved":
                return "bg-green-100 text-green-600";
            default:
                return "bg-gray-100 text-gray-600";
        }
    };

    // --- Actions ---
    const handleViewRequest = (request: VendorRequest) => {
        setSelectedRequest(request);
        setIsViewDrawerOpen(true);
    };

    const handleAction = (id: string, newStatus: VendorRequest["status"]) => {
        setRequests(prev => prev.map(r => r.id === id ? { ...r, status: newStatus } : r));
        if (selectedRequest?.id === id) {
            setSelectedRequest(prev => prev ? { ...prev, status: newStatus } : null);
        }
    };

    const confirmDelete = () => {
        setRequests(prev => prev.filter(r => r.id !== deleteTargetId));
        setDeleteTargetId(null);
    };

    // --- Filter & Pagination Logic ---
    const filteredData = requests.filter(r => {
        const matchesSearch = r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            r.shopName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            r.email.toLowerCase().includes(searchQuery.toLowerCase());
        
        const matchesStatus = statusFilter === "all" || r.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

    // --- Stats Data ---
    const stats = [
        { label: "Total Requests", value: requests.length, icon: FileText, color: "text-slate-600", bg: "bg-slate-50" },
        { label: "Pending Review", value: requests.filter(r => r.status === "Pending").length, icon: Clock, color: "text-blue-600", bg: "bg-blue-50" },
        { label: "On Hold", value: requests.filter(r => r.status === "On Hold").length, icon: PauseCircle, color: "text-orange-600", bg: "bg-orange-50" },
        { label: "Rejected", value: requests.filter(r => r.status === "Rejected").length, icon: XCircle, color: "text-red-600", bg: "bg-red-50" },
    ];

    return (
        <div className="space-y-6">
            {/* ─── Header ─── */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-[var(--color-text-primary)]">
                        Vendor Requests
                    </h1>
                    <p className="text-sm text-[var(--color-text-secondary)]">
                        Review and manage incoming vendor applications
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
                        placeholder="Search Vendor, Store, Email..."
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
                        <option value="Pending">Pending</option>
                        <option value="On Hold">On Hold</option>
                        <option value="Rejected">Rejected</option>
                    </select>
                </div>
            </div>

            {/* ─── Requests Table ─── */}
            <div className="overflow-x-auto rounded-xl border border-[var(--color-sidebar-border)] bg-white shadow-sm">
                <table className="w-full border-collapse text-left text-sm whitespace-nowrap">
                    <thead>
                        <tr className="border-b border-[var(--color-sidebar-border)] bg-[var(--color-bg-base)]/40 text-[10px] font-black uppercase tracking-widest text-[var(--color-text-muted)]">
                            <th className="px-6 py-4 w-12 text-center">#</th>
                            <th className="px-6 py-4">Vendor & Store</th>
                            <th className="px-6 py-4">Contact Info</th>
                            <th className="px-6 py-4">WA Number</th>
                            <th className="px-6 py-4 text-center">Documents</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--color-sidebar-border)]">
                        {paginatedData.map((request, index) => (
                            <tr key={request.id} className="group hover:bg-[var(--color-bg-base)]/30 transition-colors">
                                <td className="px-6 py-4 font-mono text-[var(--color-text-muted)] text-center">
                                    {startIndex + index + 1}
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex flex-col">
                                        <span className="font-bold text-[var(--color-text-primary)]">{request.name}</span>
                                        <div className="flex items-center gap-1 text-[10px] text-[var(--color-brand)] font-bold">
                                            <Store size={12} />
                                            {request.shopName}
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex flex-col gap-0.5">
                                        <span className="text-[11px] font-bold text-slate-600">{request.email}</span>
                                        <span className="text-[10px] text-slate-400 font-bold">{request.date}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <span className="font-mono font-bold text-slate-700">{request.whatsapp}</span>
                                        <a 
                                            href={`https://wa.me/${request.whatsapp.replace(/[^0-9]/g, '')}`} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="text-[#25D366] hover:scale-110 transition-transform"
                                        >
                                            <MessageCircle size={16} />
                                        </a>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-center">
                                    <button 
                                        onClick={() => handleViewRequest(request)}
                                        className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1.5 text-[10px] font-bold text-blue-600 border border-blue-100 hover:bg-blue-100 transition-colors"
                                    >
                                        <FileText size={12} />
                                        Trade License
                                    </button>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-tighter italic ${getStatusStyle(request.status)}`}>
                                        {request.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-1">
                                        <button
                                            onClick={() => handleAction(request.id, "Approved")}
                                            className="p-2 text-slate-300 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all"
                                            title="Approve"
                                        >
                                            <CheckCircle2 size={18} />
                                        </button>
                                        <button
                                            onClick={() => handleAction(request.id, "On Hold")}
                                            className="p-2 text-slate-300 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-all"
                                            title="Put on Hold"
                                        >
                                            <PauseCircle size={18} />
                                        </button>
                                        <button
                                            onClick={() => handleAction(request.id, "Rejected")}
                                            className="p-2 text-slate-300 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                                            title="Reject"
                                        >
                                            <XCircle size={18} />
                                        </button>
                                        <div className="w-px h-4 bg-slate-200 mx-1" />
                                        <button
                                            onClick={() => setDeleteTargetId(request.id)}
                                            className="p-2 text-slate-300 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-all"
                                            title="Delete"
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

            {/* ─── View Request Drawer ─── */}
            {isViewDrawerOpen && selectedRequest && (
                <div className="fixed inset-0 z-[100] flex justify-end">
                    <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setIsViewDrawerOpen(false)} />
                    <div className="relative h-full w-full max-w-lg border-l bg-white p-8 shadow-2xl animate-in slide-in-from-right duration-500 overflow-y-auto">
                        <div className="flex items-center justify-between mb-8 pb-4 border-b">
                            <div>
                                <h2 className="text-xl font-bold text-slate-900">Application Review</h2>
                                <span className="font-mono text-xs font-bold text-[var(--color-brand)]">{selectedRequest.id}</span>
                            </div>
                            <button onClick={() => setIsViewDrawerOpen(false)} className="rounded-full bg-[var(--color-bg-base)] p-2 hover:bg-slate-100 transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="space-y-8">
                            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-200">
                                <div className="flex items-center gap-3">
                                    <div className="h-12 w-12 rounded-full bg-[var(--color-brand-muted)] flex items-center justify-center text-[var(--color-brand)] font-black text-lg">
                                        {selectedRequest.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900">{selectedRequest.name}</p>
                                        <p className="text-xs font-medium text-slate-500">{selectedRequest.email}</p>
                                    </div>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase italic ${getStatusStyle(selectedRequest.status)}`}>
                                    {selectedRequest.status}
                                </span>
                            </div>

                            <div className="space-y-4">
                                <h3 className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                                    <Store size={14} /> Shop Information
                                </h3>
                                <div className="rounded-2xl border border-[var(--color-sidebar-border)] p-4 space-y-3">
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase">Store Name</p>
                                        <p className="text-sm font-bold text-slate-700">{selectedRequest.shopName}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase">Application Date</p>
                                        <p className="text-sm font-bold text-slate-700">{selectedRequest.date}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase">Business Description</p>
                                        <p className="text-xs text-slate-600 leading-relaxed italic">"{selectedRequest.description}"</p>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                                    <IdCard size={14} /> Trade License Verification
                                </h3>
                                <div className="rounded-2xl bg-slate-900 p-6 text-white shadow-xl relative overflow-hidden group">
                                    <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-brand)]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <div className="relative z-10 flex flex-col items-center gap-4 py-8">
                                        <div className="h-16 w-16 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md">
                                            <FileText size={32} className="text-[var(--color-brand)]" />
                                        </div>
                                        <div className="text-center">
                                            <p className="text-sm font-bold">Trade_License_v2.pdf</p>
                                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Ready for Review</p>
                                        </div>
                                        <button className="px-6 py-2 rounded-full bg-[var(--color-brand)] text-[10px] font-black uppercase tracking-widest shadow-lg hover:scale-105 transition-all">
                                            Open Document
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                                    <MessageCircle size={14} /> Contact Details
                                </h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="rounded-2xl border border-[var(--color-sidebar-border)] p-4">
                                        <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">WhatsApp</p>
                                        <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                                            <MessageCircle size={14} className="text-[#25D366]" />
                                            {selectedRequest.whatsapp}
                                        </div>
                                    </div>
                                    <div className="rounded-2xl border border-[var(--color-sidebar-border)] p-4">
                                        <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Email</p>
                                        <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                                            <Mail size={14} className="text-blue-500" />
                                            {selectedRequest.email.split('@')[0]}...
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-3 pt-6 border-t border-slate-100">
                                <button 
                                    onClick={() => handleAction(selectedRequest.id, "Rejected")}
                                    className="flex flex-col items-center gap-2 p-4 rounded-2xl border border-red-100 text-red-600 hover:bg-red-50 transition-all group"
                                >
                                    <XCircle size={20} className="group-hover:scale-110 transition-transform" />
                                    <span className="text-[9px] font-black uppercase tracking-widest">Reject</span>
                                </button>
                                <button 
                                    onClick={() => handleAction(selectedRequest.id, "On Hold")}
                                    className="flex flex-col items-center gap-2 p-4 rounded-2xl border border-orange-100 text-orange-600 hover:bg-orange-50 transition-all group"
                                >
                                    <PauseCircle size={20} className="group-hover:scale-110 transition-transform" />
                                    <span className="text-[9px] font-black uppercase tracking-widest">Hold</span>
                                </button>
                                <button 
                                    onClick={() => handleAction(selectedRequest.id, "Approved")}
                                    className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-green-600 text-white shadow-lg shadow-green-200 hover:bg-green-700 transition-all group"
                                >
                                    <CheckCircle2 size={20} className="group-hover:scale-110 transition-transform" />
                                    <span className="text-[9px] font-black uppercase tracking-widest">Approve</span>
                                </button>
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
                title="Remove Request Record"
            />
        </div>
    );
}
