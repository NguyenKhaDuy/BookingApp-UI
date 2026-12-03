import React from 'react';
import { input } from './promotionUtils';

export default function PromotionServiceSelector({
    form,
    setForm,
    services,
    serviceError,
    serviceLoading,
    serviceSearch,
    setServiceSearch,
}) {
    return (
        <div className="rounded-2xl border border-slate-200 p-5 text-sm">
            <h3 className="mb-3 font-semibold text-slate-900">03 · Dịch vụ áp dụng</h3>
            <input
                className={input}
                placeholder="Tìm dịch vụ..."
                value={serviceSearch}
                onChange={(e) => setServiceSearch(e.target.value)}
            />
            <div className="mt-3 font-medium">Dịch vụ áp dụng ({form.serviceIds.length})</div>
            <div className="mt-2 grid max-h-64 grid-cols-1 gap-2 overflow-y-auto rounded-xl border border-slate-200 p-2 sm:grid-cols-2">
                {serviceLoading ? (
                    'Đang tải dịch vụ...'
                ) : serviceError ? (
                    <p className="text-red-600">{serviceError}</p>
                ) : !services.length ? (
                    <p className="p-3 text-slate-500">Không có dịch vụ.</p>
                ) : (
                    services
                        .filter((s) =>
                            String(s.name || s.id)
                                .toLowerCase()
                                .includes(serviceSearch.toLowerCase()),
                        )
                        .map((s) => (
                            <label
                                key={s.id}
                                className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 transition ${form.serviceIds.includes(s.id) ? 'border-orange-300 bg-orange-50' : 'border-slate-200 hover:bg-slate-50'}`}
                            >
                                <input
                                    type="checkbox"
                                    className="h-4 w-4 accent-orange-600"
                                    checked={form.serviceIds.includes(s.id)}
                                    onChange={(e) =>
                                        setForm((f) => ({
                                            ...f,
                                            serviceIds: e.target.checked
                                                ? [...f.serviceIds, s.id]
                                                : f.serviceIds.filter((id) => id !== s.id),
                                        }))
                                    }
                                />
                                <span className="break-words">{s.name || s.id}</span>
                            </label>
                        ))
                )}
            </div>
        </div>
    );
}
