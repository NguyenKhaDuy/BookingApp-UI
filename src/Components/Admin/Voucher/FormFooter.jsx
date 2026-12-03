import React from "react";
import { Loader2 } from 'lucide-react';
import { btn, primary } from './voucherUtils';
export default function FormFooter({ close, busy, label, disabled = false }) {
    return (
        <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
            <button type="button" className={btn} disabled={busy} onClick={close}>
                Hủy
            </button>
            <button className={primary} disabled={busy || disabled}>
                {busy && <Loader2 size={16} className="animate-spin" />}
                {label}
            </button>
        </div>
    );
}
