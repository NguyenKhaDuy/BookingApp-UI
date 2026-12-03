import React from 'react';
import { X } from 'lucide-react';
import LocationSelectFields from './LocationSelectFields.jsx';
export default function LocationFormModal(props) {
    const { closeModal, editing, handleSave } = props;
    return (
        <div className="fixed inset-0 z-50 !mt-0 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="relative w-[460px] rounded-2xl border border-gray-100 bg-white p-6 shadow-2xl">
                <button onClick={closeModal} className="absolute right-3 top-3 text-gray-400 hover:text-gray-700">
                    <X size={22} />
                </button>

                <h3 className="mb-4 text-xl font-semibold">{editing ? 'Chỉnh sửa vị trí' : 'Thêm vị trí mới'}</h3>

                <LocationSelectFields {...props} />

                <button
                    onClick={handleSave}
                    className="mt-5 w-full rounded-lg bg-orange-600 py-2.5 text-sm font-medium text-white hover:bg-orange-700"
                >
                    {editing ? 'Lưu thay đổi' : 'Thêm mới'}
                </button>
            </div>
        </div>
    );
}
