import React from 'react';
import { Trash2 } from 'lucide-react';
import { button } from './promotionUtils';

export default function DeletePromotionModal({ modal, busy, close, mutate }) {
    return (
        <>
            <div className="mb-4 flex justify-center">
                <div className="rounded-full bg-red-100 p-5 text-red-600">
                    <Trash2 size={30} />
                </div>
            </div>
            <p className="break-words text-center text-sm">
                Bạn có chắc muốn xóa khuyến mãi <strong>{modal.item.name}</strong>?
            </p>
            <p className="mt-3 rounded-xl bg-red-50 p-3 text-center text-xs text-red-700">
                Thao tác này có thể không hoàn tác được.
            </p>
            <div className="mt-5 flex justify-end gap-2">
                <button disabled={busy} className={button} onClick={close}>
                    Hủy
                </button>
                <button disabled={busy} className={`${button} bg-red-600 text-white`} onClick={() => mutate()}>
                    {busy ? 'Đang xóa...' : 'Xác nhận xóa'}
                </button>
            </div>
        </>
    );
}
