import React from "react";
import { Trash2 } from 'lucide-react';
import { btn } from './voucherUtils';
export default function DeleteVoucherModal({ modal, save, busy, close }) {
 return (
<form
    onSubmit={(e) => {
        e.preventDefault();
        save();
    }}
    className="space-y-5"
>
    <div className="mx-auto w-fit rounded-full bg-red-100 p-5 text-red-600">
        <Trash2 size={30} />
    </div>
    <p className="text-center">
        Bạn có chắc muốn xóa voucher <strong>{modal.item.code}</strong>?
    </p>
    <p className="rounded-xl bg-red-50 p-3 text-center text-sm text-red-700">
        Thao tác có thể không hoàn tác được.
    </p>
    <div className="flex justify-end gap-2">
        <button type="button" className={btn} disabled={busy} onClick={close}>
            Hủy
        </button>
        <button disabled={busy} className={`${btn} bg-red-600 text-white hover:bg-red-700`}>
            {busy ? 'Đang xóa...' : 'Xác nhận xóa'}
        </button>
    </div>
</form>
 );
}
