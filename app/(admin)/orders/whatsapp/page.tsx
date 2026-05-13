"use client";

import { useState } from "react";
import {
    Search, Trash2, Eye, X, Filter,
    User, Store, Mail, Phone, Info, MessageCircle,
    ChevronLeft, ChevronRight, ExternalLink
} from "lucide-react";
import { DeleteConfirm } from "@/app/shared/DeleteConfirm";

interface WhatsAppOrder {
    id: string;
    customerName: string;
    email: string;
    phone: string;
    contactedSeller: {
        name: string;
        id: string;
        phone: string;
    };
    date: string;
    status: "Awaiting Reply" | "Interested" | "Converted" | "Spam";
    messageSummary: string;
}

export default function WhatsAppOrdersPage() {
    // --- UI State ---
    const [selectedOrder, setSelectedOrder] = useState<WhatsAppOrder | null>(null);
    const [isViewDrawerOpen, setIsViewDrawerOpen] = useState(false);
    const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

    // --- Filter & Pagination State ---
    const [searchQuery, setSearchQuery] = useState("");
    const [sellerFilter, setSellerFilter] = useState("all");
    const [statusFilter, setStatusFilter] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    // --- Data State (Mocked from E-commerce Data) ---
    const [orders, setOrders] = useState<WhatsAppOrder[]>([
        {
            id: "WA-1001",
            customerName: "Kamrul Hasan",
            email: "kamrul.h@gmail.com",
            phone: "+8801711223344",
            contactedSeller: {
                name: "FireGuard Equipments",
                id: "SEL-FE-001",
                phone: "+8801812002201"
            },
            date: "2026-05-13 10:15",
            status: "Awaiting Reply",
            messageSummary: "Inquiry about Fire Extinguisher bulk pricing."
        },
        {
            id: "WA-1002",
            customerName: "Sultana Razia",
            email: "razia.s@outlook.com",
            phone: "+8801811556677",
            contactedSeller: {
                name: "SafeTech Fire Solutions",
                id: "SEL-FE-002",
                phone: "+8801812002202"
            },
            date: "2026-05-13 11:20",
            status: "Interested",
            messageSummary: "Wants to know about installation charges for smoke detectors."
        },
        {
            id: "WA-1003",
            customerName: "Arif Ahmed",
            email: "arif.tech@yahoo.com",
            phone: "+8801911889900",
            contactedSeller: {
                name: "FireShield Industries",
                id: "SEL-FE-003",
                phone: "+8801812002203"
            },
            date: "2026-05-13 12:45",
            status: "Converted",
            messageSummary: "Order placed via WA after discussing specifications."
        },
        {
            id: "WA-1004",
            customerName: "Moushumi Akter",
            email: "moushumi.a@gmail.com",
            phone: "+8801511443322",
            contactedSeller: {
                name: "RedAlert Safety",
                id: "SEL-FE-004",
                phone: "+8801812002204"
            },
            date: "2026-05-13 14:05",
            status: "Spam",
            messageSummary: "Irrelevant promotional message."
        },
        {
            id: "WA-1005",
            customerName: "Zahidul Islam",
            email: "zahid.i@gmail.com",
            phone: "+8801311667788",
            contactedSeller: {
                name: "UltraFire Systems",
                id: "SEL-FE-005",
                phone: "+8801812002205"
            },
            date: "2026-05-13 15:30",
            status: "Awaiting Reply",
            messageSummary: "Asking for product catalog of fire safety wear."
        }
    ]);

    const getStatusStyle = (status: WhatsAppOrder["status"]) => {
        switch (status) {
            case "Awaiting Reply":
                return "bg-orange-100 text-orange-600";
            case "Interested":
                return "bg-blue-100 text-blue-600";
            case "Converted":
                return "bg-green-100 text-green-600";
            case "Spam":
                return "bg-red-100 text-red-600";
            default:
                return "bg-gray-100 text-gray-600";
        }
    };

    // --- Actions ---
    const handleViewDetails = (order: WhatsAppOrder) => {
        setSelectedOrder(order);
        setIsViewDrawerOpen(true);
    };

    const confirmDelete = () => {
        setOrders(prev => prev.filter(o => o.id !== deleteTargetId));
        setDeleteTargetId(null);
    };

    const handleStatusChange = (id: string, newStatus: WhatsAppOrder["status"]) => {
        setOrders(prev => prev.map(o => o.id === id ? { ...o, status: newStatus } : o));
    };

    // --- Filter & Pagination Logic ---
    const filteredData = orders.filter(o => {
        const matchesSearch = o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            o.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
            o.phone.includes(searchQuery);
        
        const matchesSeller = sellerFilter === "all" || o.contactedSeller.id === sellerFilter;
        const matchesStatus = statusFilter === "all" || o.status === statusFilter;

        return matchesSearch && matchesSeller && matchesStatus;
    });

    const uniqueSellerIds = Array.from(new Set(orders.map(o => o.contactedSeller.id)));

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

    return (
        <div className="space-y-6">
            {/* ─── Header ─── */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-[var(--color-text-primary)] flex items-center gap-2">
                        <MessageCircle className="text-[#25D366]" size={24} />
                        WhatsApp Inquiries
                    </h1>
                    <p className="text-sm text-[var(--color-text-secondary)]">
                        Track and manage customer inquiries coming from the e-commerce website via WhatsApp
                    </p>
                </div>

                <div className="flex gap-2">
                    <span className="flex items-center gap-2 rounded-lg bg-green-50 px-4 py-2 text-xs font-bold text-green-600 border border-green-100">
                        <ExternalLink size={14} /> Live Sync Active
                    </span>
                </div>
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
                        placeholder="Search Name, Email, Phone..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full rounded-lg bg-[var(--color-bg-base)] py-2 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-[var(--color-brand-muted)]"
                    />
                </div>

                <div className="flex items-center gap-2">
                    <select
                        value={sellerFilter}
                        onChange={(e) => setSellerFilter(e.target.value)}
                        className="rounded-lg border border-[var(--color-sidebar-border)] bg-transparent px-4 py-2 text-xs font-bold outline-none cursor-pointer"
                    >
                        <option value="all">All Sellers</option>
                        {uniqueSellerIds.map(id => (
                            <option key={id} value={id}>{id}</option>
                        ))}
                    </select>

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="rounded-lg border border-[var(--color-sidebar-border)] bg-transparent px-4 py-2 text-xs font-bold outline-none cursor-pointer"
                    >
                        <option value="all">All Status</option>
                        <option value="Awaiting Reply">Awaiting Reply</option>
                        <option value="Interested">Interested</option>
                        <option value="Converted">Converted</option>
                        <option value="Spam">Spam</option>
                    </select>
                </div>
            </div>

            {/* ─── WhatsApp Orders Table ─── */}
            <div className="overflow-x-auto rounded-xl border border-[var(--color-sidebar-border)] bg-white shadow-sm">
                <table className="w-full border-collapse text-left text-sm whitespace-nowrap">
                    <thead>
                        <tr className="border-b border-[var(--color-sidebar-border)] bg-[var(--color-bg-base)]/40 text-[10px] font-black uppercase tracking-widest text-[var(--color-text-muted)]">
                            <th className="px-6 py-4 w-12 text-center">#</th>
                            <th className="px-6 py-4">Customer Name</th>
                            <th className="px-6 py-4">Email Address</th>
                            <th className="px-6 py-4">Phone Number</th>
                            <th className="px-6 py-4">Contacted Seller</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--color-sidebar-border)]">
                        {paginatedData.map((order, index) => (
                            <tr key={order.id} className="group hover:bg-[var(--color-bg-base)]/30 transition-colors">
                                <td className="px-6 py-4 font-mono text-[var(--color-text-muted)] text-center">
                                    {startIndex + index + 1}
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-brand-muted)] text-[var(--color-brand)] font-bold text-xs">
                                            {order.customerName.charAt(0)}
                                        </div>
                                        <span className="font-bold text-[var(--color-text-primary)]">
                                            {order.customerName}
                                        </span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-[var(--color-text-secondary)] font-medium">
                                    {order.email}
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <span className="font-mono font-bold text-[var(--color-text-primary)]">
                                            {order.phone}
                                        </span>
                                        <a 
                                            href={`https://wa.me/${order.phone.replace(/[^0-9]/g, '')}`} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="p-1.5 text-[#25D366] hover:bg-green-50 rounded-lg transition-all"
                                            title="Chat on WhatsApp"
                                        >
                                            <MessageCircle size={14} />
                                        </a>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex flex-col">
                                        <span className="font-bold text-slate-700">{order.contactedSeller.name}</span>
                                        <span className="text-[10px] font-mono font-bold text-[var(--color-brand)]">
                                            {order.contactedSeller.id}
                                        </span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <select
                                        value={order.status}
                                        onChange={(e) => handleStatusChange(order.id, e.target.value as WhatsAppOrder["status"])}
                                        className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-tighter italic outline-none cursor-pointer border-none transition-all ${getStatusStyle(order.status)}`}
                                    >
                                        <option value="Awaiting Reply">Awaiting Reply</option>
                                        <option value="Interested">Interested</option>
                                        <option value="Converted">Converted</option>
                                        <option value="Spam">Spam</option>
                                    </select>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button
                                            onClick={() => handleViewDetails(order)}
                                            className="p-2 text-slate-400 hover:text-[var(--color-brand)] hover:bg-[var(--color-brand-muted)] rounded-lg transition-all"
                                        >
                                            <Eye size={18} />
                                        </button>
                                        <button
                                            onClick={() => setDeleteTargetId(order.id)}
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

            {/* ─── View Detail Drawer ─── */}
            {isViewDrawerOpen && selectedOrder && (
                <div className="fixed inset-0 z-[100] flex justify-end">
                    <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setIsViewDrawerOpen(false)} />
                    <div className="relative h-full w-full max-w-lg border-l bg-white p-8 shadow-2xl animate-in slide-in-from-right duration-500 overflow-y-auto">
                        <div className="flex items-center justify-between mb-8 pb-4 border-b">
                            <div>
                                <h2 className="text-xl font-bold text-slate-900">Inquiry Details</h2>
                                <span className="font-mono text-xs font-bold text-[var(--color-brand)]">{selectedOrder.id}</span>
                            </div>
                            <button onClick={() => setIsViewDrawerOpen(false)} className="rounded-full bg-[var(--color-bg-base)] p-2 hover:bg-slate-100 transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="space-y-8">
                            {/* Customer Section */}
                            <div className="space-y-4">
                                <h3 className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                                    <User size={14} /> Customer Information
                                </h3>
                                <div className="rounded-2xl border border-[var(--color-sidebar-border)] bg-[var(--color-bg-base)]/20 p-4">
                                    <p className="text-sm font-bold text-[var(--color-text-primary)]">{selectedOrder.customerName}</p>
                                    <div className="mt-2 flex flex-col gap-1 text-[11px] text-[var(--color-text-secondary)]">
                                        <span className="flex items-center gap-2"><Mail size={12} /> {selectedOrder.email}</span>
                                        <span className="flex items-center gap-2"><Phone size={12} /> {selectedOrder.phone}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Seller Section */}
                            <div className="space-y-4">
                                <h3 className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                                    <Store size={14} /> Contacted Seller
                                </h3>
                                <div className="rounded-2xl border border-[var(--color-sidebar-border)] p-4">
                                    <p className="text-sm font-bold">{selectedOrder.contactedSeller.name}</p>
                                    <p className="text-[10px] font-mono font-bold text-[var(--color-brand)]">{selectedOrder.contactedSeller.id}</p>
                                    <div className="mt-2 flex items-center gap-2 text-[11px] text-[var(--color-text-secondary)]">
                                        <Phone size={12} /> {selectedOrder.contactedSeller.phone}
                                    </div>
                                </div>
                            </div>

                            {/* Message Summary */}
                            <div className="space-y-4">
                                <h3 className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                                    <MessageCircle size={14} /> Inquiry Content
                                </h3>
                                <div className="rounded-2xl bg-[#25D366]/5 border border-[#25D366]/20 p-5">
                                    <p className="text-sm italic text-slate-700 leading-relaxed">
                                        "{selectedOrder.messageSummary}"
                                    </p>
                                    <div className="mt-4 flex justify-between items-center text-[10px] text-slate-400 font-bold uppercase">
                                        <span>Received: {selectedOrder.date}</span>
                                        <span className={`px-2 py-0.5 rounded-full ${getStatusStyle(selectedOrder.status)}`}>
                                            {selectedOrder.status}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="pt-6">
                                <a 
                                    href={`https://wa.me/${selectedOrder.phone.replace(/[^0-9]/g, '')}`} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3 text-xs font-black uppercase text-white shadow-lg hover:opacity-90 transition-all"
                                >
                                    <MessageCircle size={18} />
                                    Continue on WhatsApp
                                </a>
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
                title="Remove Inquiry"
            />
        </div>
    );
}
