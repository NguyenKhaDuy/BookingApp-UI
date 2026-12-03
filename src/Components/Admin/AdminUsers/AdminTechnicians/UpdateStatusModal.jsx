import { ShieldCheck, X, RefreshCw } from 'lucide-react';
import { imageSrc, display, accountOf, ACCOUNT } from './technicianUtils.js';
import AccountBadge from './AccountBadge.jsx';

export default function UpdateStatusModal({
    statusTarget,
    savingStatus,
    setStatusTarget,
    accountStatuses,
    newStatus,
    setNewStatus,
    loadingStatuses,
    statusError,
    loadAccountStatuses,
    saveAccountStatus,
}) {
    return (
        <div
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 p-3"
            onClick={() => !savingStatus && setStatusTarget(null)}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-label="Cập nhật trạng thái tài khoản"
                className="flex max-h-[90vh] w-full min-w-0 max-w-md flex-col overflow-hidden rounded-2xl bg-white shadow-xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center gap-3 border-b p-4">
                    <div className="shrink-0 rounded-xl bg-orange-50 p-3 text-orange-600">
                        <ShieldCheck size={22} />
                    </div>
                    <div className="min-w-0 flex-1">
                        <h2 className="font-bold text-slate-900">Cập nhật trạng thái tài khoản</h2>
                        <p className="text-xs text-slate-500">Quản lý tài khoản kỹ thuật viên</p>
                    </div>
                    <button
                        aria-label="Đóng"
                        disabled={savingStatus}
                        onClick={() => setStatusTarget(null)}
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-40"
                    >
                        <X size={20} />
                    </button>
                </div>
                <div className="min-h-0 space-y-4 overflow-y-auto p-4">
                    <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                        <img
                            src={imageSrc(statusTarget.avatarBase64)}
                            alt="Avatar"
                            className="h-11 w-11 shrink-0 rounded-full object-cover"
                        />
                        <div className="min-w-0 flex-1">
                            <p className="break-words font-semibold">{display(statusTarget.full_name)}</p>
                            <p className="break-all text-xs text-slate-500">{display(statusTarget.email)}</p>
                        </div>
                    </div>
                    <div>
                        <p className="mb-2 text-sm font-medium text-slate-600">Trạng thái hiện tại</p>
                        <AccountBadge value={accountOf(statusTarget)} />
                    </div>
                    <fieldset disabled={savingStatus || loadingStatuses} className="space-y-2">
                        <legend className="mb-2 text-sm font-semibold text-slate-700">Trạng thái mới</legend>
                        {loadingStatuses ? (
                            <p className="text-sm text-slate-500">Đang tải trạng thái...</p>
                        ) : (
                            accountStatuses.map((code) => (
                                <label
                                    key={code}
                                    className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 ${newStatus === code ? 'border-orange-400 bg-orange-50' : 'border-slate-200 hover:bg-slate-50'}`}
                                >
                                    <input
                                        type="radio"
                                        name="technician-account-status"
                                        value={code}
                                        checked={newStatus === code}
                                        onChange={() => setNewStatus(code)}
                                        className="accent-orange-600"
                                    />
                                    <span className="min-w-0 flex-1">
                                        <span className="block break-words text-sm font-semibold text-slate-800">
                                            {ACCOUNT[code]?.[0] || code}
                                        </span>
                                        <span className="text-xs text-slate-500">{code}</span>
                                    </span>
                                    <span
                                        className={`h-2.5 w-2.5 shrink-0 rounded-full ${ACCOUNT[code]?.[1] || 'bg-slate-100'} bg-current`}
                                    />
                                </label>
                            ))
                        )}
                    </fieldset>
                    {statusError && (
                        <div role="alert" className="break-words rounded-lg bg-red-50 p-3 text-sm text-red-600">
                            {statusError}
                            {!accountStatuses.length && (
                                <button
                                    onClick={() => loadAccountStatuses()}
                                    disabled={loadingStatuses}
                                    className="ml-2 underline"
                                >
                                    Thử lại
                                </button>
                            )}
                        </div>
                    )}
                </div>
                <div className="flex flex-wrap justify-end gap-2 border-t bg-slate-50 p-4">
                    <button
                        disabled={savingStatus}
                        onClick={() => setStatusTarget(null)}
                        className="rounded-lg border bg-white px-4 py-2 text-sm disabled:opacity-50"
                    >
                        Hủy bỏ
                    </button>
                    <button
                        disabled={
                            savingStatus ||
                            loadingStatuses ||
                            !accountStatuses.includes(newStatus) ||
                            newStatus === accountOf(statusTarget)
                        }
                        onClick={saveAccountStatus}
                        className="flex items-center gap-2 rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-50"
                    >
                        {savingStatus && <RefreshCw size={16} className="animate-spin" />}
                        {savingStatus ? 'Đang lưu...' : 'Lưu thay đổi'}
                    </button>
                </div>
            </div>
        </div>
    );
}
