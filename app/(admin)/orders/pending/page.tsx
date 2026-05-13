"use client";

import { useState } from "react";
import {
    Search, Trash2, Eye, X, Filter,
    CheckCircle, User, Store, Calendar, CreditCard,
    ArrowUpRight, Mail, Phone, Info, MapPin, ChevronLeft, ChevronRight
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
    status: "Pending Approval" | "Approved";
    grandTotal: number;
    paid: number;
    due: number;
    paymentMethod: string;
}


export default function PendingOrdersPage() {
    const router = useRouter();
    // --- UI State ---
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    const [isViewDrawerOpen, setIsViewDrawerOpen] = useState(false);
    const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

    // --- Approval Modal State ---
    const [isApproveModalOpen, setIsApproveModalOpen] = useState(false);

    // --- Filter & Pagination State ---
    const [searchQuery, setSearchQuery] = useState("");
    const [methodFilter, setMethodFilter] = useState("all");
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
            status: "Approved",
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
            status: "Pending Approval",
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
            status: "Pending Approval",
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
            status: "Pending Approval",
            grandTotal: 175000,
            paid: 50000,
            due: 125000,
            paymentMethod: "Online / Partial"
        },
        {
            id: "7",
            orderNo: "ORD-FE-1007",
            customer: { name: "Shah Cement Factory", email: "safety@shahcement.com", phone: "+8801711001107", customerAddress: "Munshiganj" },
            seller: { name: "FirePro Bangladesh", id: "SEL-FE-007", email: "sales@firepro.com", phone: "+8801812002207", sellerAddress: "Narayanganj" },
            date: "2026-05-10 15:00",
            status: "Approved",
            grandTotal: 260000,
            paid: 260000,
            due: 0,
            paymentMethod: "Bank Transfer"
        },
        {
            id: "8",
            orderNo: "ORD-FE-1008",
            customer: { name: "Bashundhara Group Safety", email: "safety@bg.com", phone: "+8801711001108", customerAddress: "Bashundhara, Dhaka" },
            seller: { name: "SafeLine Equipments", id: "SEL-FE-008", email: "sales@safeline.com", phone: "+8801812002208", sellerAddress: "Tejgaon" },
            date: "2026-05-10 15:05",
            status: "Pending Approval",
            grandTotal: 390000,
            paid: 200000,
            due: 190000,
            paymentMethod: "LC"
        },
        {
            id: "9",
            orderNo: "ORD-FE-1009",
            customer: { name: "RMG Safety Alliance", email: "info@rmgsa.com", phone: "+8801711001109", customerAddress: "Ashulia" },
            seller: { name: "FireSecure Ltd", id: "SEL-FE-009", email: "sales@firesecure.com", phone: "+8801812002209", sellerAddress: "Savar" },
            date: "2026-05-10 15:10",
            status: "Approved",
            grandTotal: 145000,
            paid: 145000,
            due: 0,
            paymentMethod: "Online"
        },
        {
            id: "10",
            orderNo: "ORD-FE-1010",
            customer: { name: "City Corporation Dhaka", email: "safety@dcc.gov.bd", phone: "+8801711001110", customerAddress: "Dhaka North" },
            seller: { name: "FlameGuard Systems", id: "SEL-FE-010", email: "sales@flameguard.com", phone: "+8801812002210", sellerAddress: "Uttara" },
            date: "2026-05-10 15:15",
            status: "Pending Approval",
            grandTotal: 520000,
            paid: 120000,
            due: 400000,
            paymentMethod: "Government Tender"
        },
        {
            id: "11",
            orderNo: "ORD-FE-1011",
            customer: { name: "Square Pharma Safety", email: "safety@square.com", phone: "+8801711001111", customerAddress: "Pabna" },
            seller: { name: "FireMax Ltd", id: "SEL-FE-011", email: "sales@firemax.com", phone: "+8801812002211", sellerAddress: "Gazipur" },
            date: "2026-05-10 15:20",
            status: "Pending Approval",
            grandTotal: 185000,
            paid: 85000,
            due: 100000,
            paymentMethod: "Bank Transfer"
        },
        {
            id: "12",
            orderNo: "ORD-FE-1012",
            customer: { name: "ACI Industrial Safety", email: "safety@aci.com", phone: "+8801711001112", customerAddress: "Tejgaon" },
            seller: { name: "RapidFire Solutions", id: "SEL-FE-012", email: "sales@rapidfire.com", phone: "+8801812002212", sellerAddress: "Mirpur" },
            date: "2026-05-10 15:25",
            status: "Approved",
            grandTotal: 240000,
            paid: 240000,
            due: 0,
            paymentMethod: "LC"
        },
        {
            id: "13",
            orderNo: "ORD-FE-1013",
            customer: { name: "Karnaphuli Industrial Zone", email: "safety@kiz.com", phone: "+8801711001113", customerAddress: "Chattogram" },
            seller: { name: "FireCore Systems", id: "SEL-FE-013", email: "sales@firecore.com", phone: "+8801812002213", sellerAddress: "CEPZ" },
            date: "2026-05-10 15:30",
            status: "Approved",
            grandTotal: 310000,
            paid: 310000,
            due: 0,
            paymentMethod: "Bank Transfer"
        },
        {
            id: "14",
            orderNo: "ORD-FE-1014",
            customer: { name: "EPZ Safety Unit", email: "safety@epz.com", phone: "+8801711001114", customerAddress: "Chattogram EPZ" },
            seller: { name: "ShieldFire Ltd", id: "SEL-FE-014", email: "sales@shieldfire.com", phone: "+8801812002214", sellerAddress: "Dhaka" },
            date: "2026-05-10 15:35",
            status: "Pending Approval",
            grandTotal: 275000,
            paid: 75000,
            due: 200000,
            paymentMethod: "Online / Partial"
        },
        {
            id: "15",
            orderNo: "ORD-FE-1015",
            customer: { name: "Beximco Safety Division", email: "safety@beximco.com", phone: "+8801711001115", customerAddress: "Dhaka" },
            seller: { name: "FirePoint Equipments", id: "SEL-FE-015", email: "sales@firepoint.com", phone: "+8801812002215", sellerAddress: "Narayanganj" },
            date: "2026-05-10 15:40",
            status: "Approved",
            grandTotal: 195000,
            paid: 195000,
            due: 0,
            paymentMethod: "Bank Transfer"
        },
        {
            id: "16",
            orderNo: "ORD-FE-1016",
            customer: { name: "Navana Construction Safety", email: "safety@navana.com", phone: "+8801711001116", customerAddress: "Banani" },
            seller: { name: "FireTech Global", id: "SEL-FE-016", email: "sales@firetech.com", phone: "+8801812002216", sellerAddress: "Tejgaon" },
            date: "2026-05-10 15:45",
            status: "Pending Approval",
            grandTotal: 330000,
            paid: 100000,
            due: 230000,
            paymentMethod: "LC"
        },
        {
            id: "17",
            orderNo: "ORD-FE-1017",
            customer: { name: "Pran Industrial Safety", email: "safety@pran.com", phone: "+8801711001117", customerAddress: "Narsingdi" },
            seller: { name: "SafeZone Ltd", id: "SEL-FE-017", email: "sales@safezone.com", phone: "+8801812002217", sellerAddress: "Gazipur" },
            date: "2026-05-10 15:50",
            status: "Pending Approval",
            grandTotal: 160000,
            paid: 60000,
            due: 100000,
            paymentMethod: "Online"
        },
        {
            id: "18",
            orderNo: "ORD-FE-1018",
            customer: { name: "Rangpur Fire Safety Unit", email: "safety@rangpur.gov.bd", phone: "+8801711001118", customerAddress: "Rangpur" },
            seller: { name: "BrightFire Systems", id: "SEL-FE-018", email: "sales@brightfire.com", phone: "+8801812002218", sellerAddress: "Dhaka" },
            date: "2026-05-10 15:55",
            status: "Approved",
            grandTotal: 140000,
            paid: 140000,
            due: 0,
            paymentMethod: "Bank Transfer"
        },
        {
            id: "19",
            orderNo: "ORD-FE-1019",
            customer: { name: "Khulna Industrial Safety", email: "safety@khulna.com", phone: "+8801711001119", customerAddress: "Khulna" },
            seller: { name: "FireShield Pro", id: "SEL-FE-019", email: "sales@fireshieldpro.com", phone: "+8801812002219", sellerAddress: "Khulna EPZ" },
            date: "2026-05-10 16:00",
            status: "Approved",
            grandTotal: 225000,
            paid: 225000,
            due: 0,
            paymentMethod: "Online"
        },
        {
            id: "20",
            orderNo: "ORD-FE-1020",
            customer: { name: "Sylhet Gas Field Safety", email: "safety@sylhet.com", phone: "+8801711001120", customerAddress: "Sylhet" },
            seller: { name: "FireGuard Equipments", id: "SEL-FE-001", email: "sales@fireguard.com", phone: "+8801812002201", sellerAddress: "Tejgaon, Dhaka" },
            date: "2026-05-10 16:05",
            status: "Pending Approval",
            grandTotal: 410000,
            paid: 150000,
            due: 260000,
            paymentMethod: "LC / Partial"
        }

    ]);

    const getStatusStyle = (status: Order["status"]) => {
        switch (status) {
            case "Pending Approval":
                return "bg-orange-100 text-orange-600";
            case "Approved":
                return "bg-green-100 text-green-600";
            default:
                return "bg-gray-100 text-gray-600";
        }
    };

    // --- Actions ---
    const handleViewOrder = (order: Order) => {
        setSelectedOrder(order);
        setIsViewDrawerOpen(true);
    };

    // --- Open Approval Modal ---
    const handleApproveClick = (order: Order) => {
        setSelectedOrder(order);
        setIsApproveModalOpen(true);
    };

    // --- Confirm Approval ---
    const confirmApprove = () => {
        console.log("Approve confirmed for order:", selectedOrder?.orderNo);

        setOrders(prev =>
            prev.map(order =>
                order.id === selectedOrder?.id
                    ? { ...order, status: "Approved" }
                    : order
            )
        );

        setIsApproveModalOpen(false);
        setIsViewDrawerOpen(false);

        // Redirect to Order List page
        router.push("/orders/list");
    };

    // --- Delete ---
    const confirmDelete = () => {
        setOrders(prev => prev.filter(o => o.id !== deleteTargetId));
        setDeleteTargetId(null);
    };

    // --- Filter & Pagination Logic ---
    const filteredData = orders.filter(o => {
        const matchesSearch = o.orderNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
            o.customer.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = methodFilter === "all" || methodFilter === "Status" || o.status === methodFilter;
        return matchesSearch && matchesStatus;
    });

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

    return (
        <div className="space-y-6">
            {/* ─── Header ─── */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-[var(--color-text-primary)]">
                        Pending Orders
                    </h1>
                    <p className="text-sm text-[var(--color-text-secondary)]">
                        Approve new orders to send them to Seller Panels
                    </p>
                </div>

                <div className="flex gap-2">
                    <span className="flex items-center gap-2 rounded-lg bg-orange-50 px-4 py-2 text-xs font-bold text-orange-600 border border-orange-100">
                        <Info size={14} /> Admin Approval Required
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
                        placeholder="Search Order ID, Customer..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full rounded-lg bg-[var(--color-bg-base)] py-2 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-[var(--color-brand-muted)]"
                    />
                </div>

                <select
                    className="rounded-lg border border-[var(--color-sidebar-border)] bg-transparent px-4 py-2 text-xs font-bold outline-none"
                    value={methodFilter}
                    onChange={(e) => setMethodFilter(e.target.value)}
                >
                    <option value="all">All Status</option>
                    <option value="Approved">Approved</option>
                    <option value="Pending Approval">Pending for Approval</option>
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
                            <tr
                                key={order.id}
                                className="group hover:bg-[var(--color-bg-base)]/30 transition-colors"
                            >

                                <td className="px-6 py-4 font-mono text-[var(--color-text-muted)] text-center">
                                    {index + 1}
                                </td>

                                <td className="px-6 py-4">
                                    <div className="flex flex-col">
                                        <span className="font-bold text-[var(--color-brand)]">
                                            {order.orderNo}
                                        </span>

                                        <span className="text-[10px] text-[var(--color-text-muted)]">
                                            {order.date}
                                        </span>
                                    </div>
                                </td>

                                <td className="px-6 py-4">
                                    <div className="flex flex-col gap-0.5">
                                        <span className="font-bold text-[var(--color-text-primary)]">
                                            {order.customer.name}
                                        </span>

                                        <span className="text-[11px] font-mono font-bold text-[var(--color-text-secondary)]">
                                            {order.customer.phone}
                                        </span>

                                        <span className="text-[11px] font-mono font-bold text-[var(--color-text-secondary)]">
                                            {order.customer.email}
                                        </span>
                                    </div>
                                </td>

                                <td className="px-6 py-4">
                                    <div className="flex flex-col gap-0.5">
                                        <span className="font-bold text-slate-700">
                                            {order.seller.name}
                                        </span>

                                        <span className="text-[10px] font-mono font-bold text-[var(--color-brand)]">
                                            {order.seller.id}
                                        </span>
                                        <span className="text-[10px] font-mono font-bold text-[var(--color-text-secondary)]">
                                            {order.seller.email}
                                        </span>
                                    </div>
                                </td>

                                <td className="px-6 py-4">
                                    <div className="flex flex-col">
                                        <span className="font-bold text-[var(--color-text-primary)]">
                                            ৳{order.grandTotal.toFixed(2)}
                                        </span>
                                        <span className="text-[10px] font-bold text-green-500">
                                            Paid: ৳{order.paid.toFixed(2)}
                                        </span>

                                        <span className="text-[10px] text-red-500 font-bold">
                                            Due: ৳{order.due.toFixed(2)}
                                        </span>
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

                                        <button
                                            onClick={() => handleApproveClick(order)}
                                            className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all"
                                        >
                                            <CheckCircle size={18} />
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
                        <div className="flex items-center gap-1">
                            {Array.from({ length: totalPages }).map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCurrentPage(i + 1)}
                                    className={`h-8 w-8 rounded-lg text-xs font-bold transition-colors ${currentPage === i + 1 ? 'bg-[var(--color-brand)] text-white' : 'border border-[var(--color-sidebar-border)] bg-white hover:bg-[var(--color-bg-base)] text-[var(--color-text-primary)]'}`}
                                >
                                    {i + 1}
                                </button>
                            ))}
                        </div>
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

                    <div
                        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
                        onClick={() => setIsViewDrawerOpen(false)}
                    />

                    <div className="relative h-full w-full max-w-lg border-l bg-white p-8 shadow-2xl animate-in slide-in-from-right duration-500 overflow-y-auto">

                        <div className="flex items-center justify-between mb-8 pb-4 border-b">
                            <div>
                                <h2 className="text-xl font-bold">
                                    Order Details
                                </h2>

                                <span className="font-mono text-xs font-bold text-[var(--color-brand)]">
                                    {selectedOrder.orderNo}
                                </span>
                            </div>

                            <button
                                onClick={() => setIsViewDrawerOpen(false)}
                                className="rounded-full bg-[var(--color-bg-base)] p-2 hover:bg-slate-100 transition-colors"
                            >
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
                                    <p className="text-sm font-bold text-[var(--color-text-primary)]">
                                        {selectedOrder.customer.name}
                                    </p>

                                    <div className="mt-2 flex flex-col gap-1 text-[11px] text-[var(--color-text-secondary)]">
                                        <span className="flex items-center gap-2">
                                            <Mail size={12} />
                                            {selectedOrder.customer.email}
                                        </span>

                                        <span className="flex items-center gap-2">
                                            <Phone size={12} />
                                            {selectedOrder.customer.phone}
                                        </span>
                                        <span className="flex items-center gap-2">
                                            <MapPin size={12} />
                                            {selectedOrder.customer.customerAddress}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Seller Section */}
                            <div className="space-y-4">
                                <h3 className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                                    <Store size={14} /> Seller Information
                                </h3>

                                <div className="rounded-2xl border border-[var(--color-sidebar-border)] p-4">

                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="text-sm font-bold">
                                                {selectedOrder.seller.name}
                                            </p>

                                            <p className="text-[10px] font-mono font-bold text-[var(--color-brand)]">
                                                {selectedOrder.seller.id}
                                            </p>
                                        </div>

                                        <span className="rounded-lg bg-green-50 px-2 py-1 text-[10px] font-bold text-green-600">
                                            Active Seller
                                        </span>
                                    </div>

                                    <div className="mt-3 grid grid-cols-2 gap-4 text-[11px] text-[var(--color-text-secondary)]">
                                        <span className="flex items-center gap-2">
                                            <Mail size={12} />
                                            {selectedOrder.seller.email}
                                        </span>

                                        <span className="flex items-center gap-2">
                                            <Phone size={12} />
                                            {selectedOrder.seller.phone}
                                        </span>
                                        <span className="flex items-center gap-2">
                                            <MapPin size={12} />
                                            {selectedOrder.seller.sellerAddress}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Payment Summary */}
                            <div className="space-y-4">
                                <h3 className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                                    <CreditCard size={14} /> Payment & Totals
                                </h3>

                                <div className="space-y-3 rounded-2xl bg-slate-900 p-6 text-white shadow-xl">

                                    <div className="flex justify-between text-xs text-slate-400">
                                        <span>Payment Method</span>
                                        <span className="font-bold text-white">
                                            {selectedOrder.paymentMethod}
                                        </span>
                                    </div>

                                    <div className="flex justify-between text-lg font-bold">
                                        <span>Grand Total</span>
                                        <span className="text-[var(--color-brand)]">
                                            ৳{selectedOrder.grandTotal.toFixed(2)}
                                        </span>
                                    </div>

                                    <div className="border-t border-white/10 pt-3 flex justify-between text-sm">
                                        <span className="text-green-400">Paid Amount</span>
                                        <span className="font-bold">
                                            ৳{selectedOrder.paid.toFixed(2)}
                                        </span>
                                    </div>

                                    <div className="flex justify-between text-sm">
                                        <span className="text-red-400">Remaining Due</span>
                                        <span className="font-bold font-mono underline underline-offset-4">
                                            ৳{selectedOrder.due.toFixed(2)}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="grid grid-cols-2 gap-4 pt-4">

                                <button className="flex items-center justify-center gap-2 rounded-xl border border-red-200 py-3 text-xs font-black uppercase text-red-600 hover:bg-red-50 transition-all">
                                    Cancel Order
                                </button>

                                <button
                                    onClick={() => handleApproveClick(selectedOrder)}
                                    className="flex items-center justify-center gap-2 rounded-xl bg-[var(--color-brand)] py-3 text-xs font-black uppercase text-white shadow-lg hover:opacity-90 transition-all"
                                >
                                    Approve & Push
                                    <ArrowUpRight size={14} />
                                </button>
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