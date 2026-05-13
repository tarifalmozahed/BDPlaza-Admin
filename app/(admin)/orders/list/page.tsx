"use client";

import { useState } from "react";
import {
    Search, Trash2, Eye, X, Filter,
    CheckCircle, User, Store, Calendar, CreditCard,
    ArrowUpRight, Mail, Phone, Info, MapPin, ChevronLeft, ChevronRight,
    ShoppingBag, Clock, Package, CheckSquare
} from "lucide-react";
import { useRouter } from "next/navigation";
import { DeleteConfirm } from "@/app/shared/DeleteConfirm";
import { OrderApproveModal } from "@/app/shared/OrderApproveModal";

interface Order {
    id: string;
    orderNo: string;
    customer: { name: string; email: string; phone: string; customerAddress: string };
    seller: { name: string; id: string; email: string; phone: string; sellerAddress: string };
    date: string;
    status: "Pending Approval" | "Approved" | "Processing" | "Shipped" | "Delivered" | "Cancelled";
    grandTotal: number;
    paid: number;
    due: number;
    paymentMethod: string;
}

export default function OrderListPage() {
    const router = useRouter();
    // --- UI State ---
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    const [isViewDrawerOpen, setIsViewDrawerOpen] = useState(false);
    const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

    // --- Approval Modal State ---
    const [isApproveModalOpen, setIsApproveModalOpen] = useState(false);

    // --- Filter & Pagination State ---
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    // --- Data State ---
    const [orders, setOrders] = useState<Order[]>([
        {
            id: "1",
            orderNo: "ORD-FE-1001",
            customer: { name: "Dhaka Fire Safety Ltd", email: "info@dfsafety.com", phone: "+8801711001101", customerAddress: "Gulshan-2, Dhaka" },
            seller: { name: "FireGuard Equipments", id: "SEL-FE-001", email: "sales@fireguard.com", phone: "+8801812002201", sellerAddress: "Tejgaon, Dhaka" },
            date: "2026-05-10 14:30",
            status: "Pending Approval",
            grandTotal: 125000,
            paid: 25000,
            due: 100000,
            paymentMethod: "Bank Transfer / Partial"
        },
        {
            id: "2",
            orderNo: "ORD-FE-1002",
            customer: { name: "Bangladesh Fire Service Supply", email: "procurement@bfs.gov.bd", phone: "+8801711001102", customerAddress: "Segunbagicha, Dhaka" },
            seller: { name: "SafeTech Fire Solutions", id: "SEL-FE-002", email: "contact@safetech.com", phone: "+8801812002202", sellerAddress: "Mirpur, Dhaka" },
            date: "2026-05-10 14:35",
            status: "Delivered",
            grandTotal: 98000,
            paid: 98000,
            due: 0,
            paymentMethod: "Online"
        },
        {
            id: "3",
            orderNo: "ORD-FE-1003",
            customer: { name: "Metro Construction Ltd", email: "info@metro.com", phone: "+8801711001103", customerAddress: "Uttara, Dhaka" },
            seller: { name: "FireShield Industries", id: "SEL-FE-003", email: "sales@fireshield.com", phone: "+8801812002203", sellerAddress: "Narayanganj" },
            date: "2026-05-10 14:40",
            status: "Processing",
            grandTotal: 210000,
            paid: 100000,
            due: 110000,
            paymentMethod: "LC"
        },
        {
            id: "4",
            orderNo: "ORD-FE-1004",
            customer: { name: "Chattogram Port Authority", email: "safety@port.gov.bd", phone: "+8801711001104", customerAddress: "Chattogram Port" },
            seller: { name: "RedAlert Safety", id: "SEL-FE-004", email: "info@redalert.com", phone: "+8801812002204", sellerAddress: "CEPZ, Chattogram" },
            date: "2026-05-10 14:45",
            status: "Shipped",
            grandTotal: 450000,
            paid: 150000,
            due: 300000,
            paymentMethod: "LC / Partial"
        },
        {
            id: "5",
            orderNo: "ORD-FE-1005",
            customer: { name: "Dhaka Metro Rail", email: "safety@dmr.gov.bd", phone: "+8801711001105", customerAddress: "Motijheel, Dhaka" },
            seller: { name: "UltraFire Systems", id: "SEL-FE-005", email: "sales@ultrafire.com", phone: "+8801812002205", sellerAddress: "Banani, Dhaka" },
            date: "2026-05-10 14:50",
            status: "Approved",
            grandTotal: 320000,
            paid: 320000,
            due: 0,
            paymentMethod: "Bank Transfer"
        },
        {
            id: "6",
            orderNo: "ORD-FE-1006",
            customer: { name: "EverSafe Industrial Park", email: "procurement@eversafe.com", phone: "+8801711001106", customerAddress: "Savar, Dhaka" },
            seller: { name: "Guardian Fire Tech", id: "SEL-FE-006", email: "sales@guardianfire.com", phone: "+8801812002206", sellerAddress: "Gazipur" },
            date: "2026-05-10 14:55",
            status: "Cancelled",
            grandTotal: 175000,
            paid: 50000,
            due: 125000,
            paymentMethod: "Online / Partial"
        }
    ]);

    const getStatusStyle = (status: Order["status"]) => {
        switch (status) {
            case "Pending Approval":
                return "bg-orange-100 text-orange-600";
            case "Approved":
                return "bg-blue-100 text-blue-600";
            case "Processing":
                return "bg-purple-100 text-purple-600";
            case "Shipped":
                return "bg-cyan-100 text-cyan-600";
            case "Delivered":
                return "bg-green-100 text-green-600";
            case "Cancelled":
                return "bg-red-100 text-red-600";
            default:
                return "bg-gray-100 text-gray-600";
        }
    };

    // --- Actions ---
    const handleViewOrder = (order: Order) => {
        setSelectedOrder(order);
        setIsViewDrawerOpen(true);
    };

    const handleApproveClick = (order: Order) => {
        setSelectedOrder(order);
        setIsApproveModalOpen(true);
    };

    const confirmApprove = () => {
        setOrders(prev =>
            prev.map(order =>
                order.id === selectedOrder?.id
                    ? { ...order, status: "Approved" }
                    : order
            )
        );
        setIsApproveModalOpen(false);
    };

    const confirmDelete = () => {
        setOrders(prev => prev.filter(o => o.id !== deleteTargetId));
        setDeleteTargetId(null);
    };

    // --- Filter & Pagination Logic ---
    const filteredData = orders.filter(o => {
        const matchesSearch = o.orderNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
            o.customer.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === "all" || o.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

    // --- Stats Data ---
    const stats = [
        { label: "Total Orders", value: orders.length, icon: ShoppingBag, color: "text-blue-600", bg: "bg-blue-50" },
        { label: "Pending Approval", value: orders.filter(o => o.status === "Pending Approval").length, icon: Clock, color: "text-orange-600", bg: "bg-orange-50" },
        { label: "Processing", value: orders.filter(o => o.status === "Processing").length, icon: Package, color: "text-purple-600", bg: "bg-purple-50" },
        { label: "Delivered", value: orders.filter(o => o.status === "Delivered").length, icon: CheckSquare, color: "text-green-600", bg: "bg-green-50" },
    ];

    return (
        <div className="space-y-6">
            {/* ─── Header ─── */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-[var(--color-text-primary)]">
                        Order List
                    </h1>
                    <p className="text-sm text-[var(--color-text-secondary)]">
                        Manage all customer orders and their current status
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
                        placeholder="Search Order ID, Customer..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full rounded-lg bg-[var(--color-bg-base)] py-2 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-[var(--color-brand-muted)]"
                    />
                </div>

                <select
                    className="rounded-lg border border-[var(--color-sidebar-border)] bg-transparent px-4 py-2 text-xs font-bold outline-none"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="all">All Status</option>
                    <option value="Pending Approval">Pending Approval</option>
                    <option value="Approved">Approved</option>
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                </select>
            </div>

            {/* ─── Orders Table ─── */}
            <div className="overflow-x-auto rounded-xl border border-[var(--color-sidebar-border)] bg-white shadow-sm">
                <table className="w-full border-collapse text-left text-sm whitespace-nowrap">
                    <thead>
                        <tr className="border-b border-[var(--color-sidebar-border)] bg-[var(--color-bg-base)]/40 text-[10px] font-black uppercase tracking-widest text-[var(--color-text-muted)]">
                            <th className="px-6 py-4 w-12 text-center">#</th>
                            <th className="px-6 py-4">Order Info</th>
                            <th className="px-6 py-4">Customer Details</th>
                            <th className="px-6 py-4">Seller Info</th>
                            <th className="px-6 py-4">Financials</th>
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
                                    <div className="flex flex-col">
                                        <span className="font-bold text-[var(--color-brand)]">{order.orderNo}</span>
                                        <span className="text-[10px] text-[var(--color-text-muted)]">{order.date}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex flex-col gap-0.5">
                                        <span className="font-bold text-[var(--color-text-primary)]">{order.customer.name}</span>
                                        <span className="text-[11px] font-mono font-bold text-[var(--color-text-secondary)]">{order.customer.phone}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex flex-col gap-0.5">
                                        <span className="font-bold text-slate-700">{order.seller.name}</span>
                                        <span className="text-[10px] font-mono font-bold text-[var(--color-brand)]">{order.seller.id}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex flex-col">
                                        <span className="font-bold text-[var(--color-text-primary)]">৳{order.grandTotal.toLocaleString()}</span>
                                        <span className="text-[10px] text-red-500 font-bold">Due: ৳{order.due.toLocaleString()}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-tighter italic ${getStatusStyle(order.status)}`}>
                                        {order.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button
                                            onClick={() => handleViewOrder(order)}
                                            className="p-2 text-slate-400 hover:text-[var(--color-brand)] hover:bg-[var(--color-brand-muted)] rounded-lg transition-all"
                                        >
                                            <Eye size={18} />
                                        </button>
                                        {order.status === "Pending Approval" && (
                                            <button
                                                onClick={() => handleApproveClick(order)}
                                                className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all"
                                            >
                                                <CheckCircle size={18} />
                                            </button>
                                        )}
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

            {/* ─── View Order Drawer ─── */}
            {isViewDrawerOpen && selectedOrder && (
                <div className="fixed inset-0 z-[100] flex justify-end">
                    <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setIsViewDrawerOpen(false)} />
                    <div className="relative h-full w-full max-w-lg border-l bg-white p-8 shadow-2xl animate-in slide-in-from-right duration-500 overflow-y-auto">
                        <div className="flex items-center justify-between mb-8 pb-4 border-b">
                            <div>
                                <h2 className="text-xl font-bold">Order Details</h2>
                                <span className="font-mono text-xs font-bold text-[var(--color-brand)]">{selectedOrder.orderNo}</span>
                            </div>
                            <button onClick={() => setIsViewDrawerOpen(false)} className="rounded-full bg-[var(--color-bg-base)] p-2 hover:bg-slate-100 transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="space-y-8">
                            <div className="space-y-4">
                                <h3 className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                                    <User size={14} /> Customer Information
                                </h3>
                                <div className="rounded-2xl border border-[var(--color-sidebar-border)] bg-[var(--color-bg-base)]/20 p-4">
                                    <p className="text-sm font-bold text-[var(--color-text-primary)]">{selectedOrder.customer.name}</p>
                                    <div className="mt-2 flex flex-col gap-1 text-[11px] text-[var(--color-text-secondary)]">
                                        <span className="flex items-center gap-2"><Mail size={12} /> {selectedOrder.customer.email}</span>
                                        <span className="flex items-center gap-2"><Phone size={12} /> {selectedOrder.customer.phone}</span>
                                        <span className="flex items-center gap-2"><MapPin size={12} /> {selectedOrder.customer.customerAddress}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                                    <Store size={14} /> Seller Information
                                </h3>
                                <div className="rounded-2xl border border-[var(--color-sidebar-border)] p-4">
                                    <p className="text-sm font-bold">{selectedOrder.seller.name}</p>
                                    <p className="text-[10px] font-mono font-bold text-[var(--color-brand)]">{selectedOrder.seller.id}</p>
                                    <div className="mt-3 flex flex-col gap-1 text-[11px] text-[var(--color-text-secondary)]">
                                        <span className="flex items-center gap-2"><Mail size={12} /> {selectedOrder.seller.email}</span>
                                        <span className="flex items-center gap-2"><Phone size={12} /> {selectedOrder.seller.phone}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                                    <CreditCard size={14} /> Payment & Totals
                                </h3>
                                <div className="space-y-3 rounded-2xl bg-slate-900 p-6 text-white shadow-xl">
                                    <div className="flex justify-between text-xs text-slate-400">
                                        <span>Payment Method</span>
                                        <span className="font-bold text-white">{selectedOrder.paymentMethod}</span>
                                    </div>
                                    <div className="flex justify-between text-lg font-bold">
                                        <span>Grand Total</span>
                                        <span className="text-[var(--color-brand)]">৳{selectedOrder.grandTotal.toLocaleString()}</span>
                                    </div>
                                    <div className="border-t border-white/10 pt-3 flex justify-between text-sm">
                                        <span className="text-green-400">Paid Amount</span>
                                        <span className="font-bold">৳{selectedOrder.paid.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-red-400">Remaining Due</span>
                                        <span className="font-bold">৳{selectedOrder.due.toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* ─── Approval Modal ─── */}
            {selectedOrder && (
                <OrderApproveModal
                    isOpen={isApproveModalOpen}
                    onClose={() => setIsApproveModalOpen(false)}
                    onConfirm={confirmApprove}
                    orderNo={selectedOrder.orderNo}
                    sellerName={selectedOrder.seller.name}
                />
            )}

            {/* ─── Delete Confirm ─── */}
            <DeleteConfirm
                isOpen={!!deleteTargetId}
                onClose={() => setDeleteTargetId(null)}
                onConfirm={confirmDelete}
                title="Delete Record"
            />
        </div>
    );
}
