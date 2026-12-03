import { RefreshCw, Plus } from 'lucide-react';

export default function TechnicianHeader({ updateLevel, loading, getStaffId, showToast, setStaffId, setShowAddModal }) {
    return (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Quản lý kỹ thuật viên</h1>
                <p className="mt-1 text-sm text-slate-500">
                    Quản lý hồ sơ, tài khoản và hoạt động của kỹ thuật viên KingTech.
                </p>
            </div>
            <div className="flex flex-wrap gap-2">
                <button
                    onClick={updateLevel}
                    disabled={loading}
                    className="flex items-center gap-2 rounded-lg border border-orange-200 bg-white px-3 py-2 text-sm font-semibold text-orange-600 hover:bg-orange-50 disabled:opacity-50"
                >
                    <RefreshCw size={16} /> Cập nhật cấp độ
                </button>
                <button
                    onClick={() => {
                        const currentStaffId = getStaffId();
                        if (!currentStaffId) {
                            showToast('Không tìm thấy ID người đăng nhập. Vui lòng đăng nhập lại.', 'error');
                            return;
                        }
                        setStaffId(currentStaffId);
                        setShowAddModal(true);
                    }}
                    className="flex items-center gap-2 rounded-lg bg-orange-600 px-3 py-2 text-sm font-semibold text-white hover:bg-orange-700"
                >
                    <Plus size={17} /> Thêm kỹ thuật viên
                </button>
            </div>
        </div>
    );
}
