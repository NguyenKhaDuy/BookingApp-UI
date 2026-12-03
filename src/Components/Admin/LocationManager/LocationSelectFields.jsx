import React from 'react';

export default function LocationSelectFields({
    form,
    setForm,
    provinces,
    districts,
    wards,
    handleProvinceChange,
    handleDistrictChange,
}) {
    return (
        <div className="space-y-3">
            <select
                className="w-full rounded-xl border border-gray-300 p-4 px-3 py-2 text-sm outline-orange-500"
                value={form.province}
                onChange={handleProvinceChange}
            >
                <option value="">-- Chọn Tỉnh/Thành phố --</option>
                {provinces.map((p) => (
                    <option key={p.code} value={p.name}>
                        {p.name}
                    </option>
                ))}
            </select>

            <select
                className="w-full rounded-xl border border-gray-300 p-4 px-3 py-2 text-sm outline-orange-500"
                value={form.district}
                onChange={handleDistrictChange}
                disabled={!districts.length}
            >
                <option value="">-- Chọn Quận/Huyện --</option>
                {districts.map((d) => (
                    <option key={d.code} value={d.name}>
                        {d.name}
                    </option>
                ))}
            </select>

            <select
                className="w-full rounded-xl border border-gray-300 p-4 px-3 py-2 text-sm outline-orange-500"
                value={form.ward}
                onChange={(e) => setForm({ ...form, ward: e.target.value })}
                disabled={!wards.length}
            >
                <option value="">-- Chọn Phường/Xã --</option>
                {wards.map((w) => (
                    <option key={w.code} value={w.name}>
                        {w.name}
                    </option>
                ))}
            </select>
        </div>
    );
}
