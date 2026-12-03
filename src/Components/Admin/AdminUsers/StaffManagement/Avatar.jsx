import React, { useState, useEffect, useCallback } from 'react';
import {
    Users,
    UserPlus,
    UserCheck,
    UserX,
    Search,
    RefreshCw,
    Eye,
    Pencil,
    Trash2,
    X,
    ChevronLeft,
    ChevronRight,
    Mail,
    Phone,
    MapPin,
    CalendarDays,
    BriefcaseBusiness,
    Building2,
    Loader2,
    ShieldCheck,
    UserRound,
    Save,
    AlertTriangle,
} from 'lucide-react';
import {
    EMPTY_FORM,
    uniqueRoles,
    getStaffRoles,
    ACCOUNT_STATUSES,
    isActive,
    getStatusLabel,
    getStaffStatusId,
    formatStaffStatus,
    getStaffStatusName,
    toInputDate,
    formatDate,
    getErrorMessage,
    getInitials,
} from './staffUtils';
export default function Avatar({ staff, size = 'md' }) {
    const [imageError, setImageError] = useState(false);

    const sizes = {
        sm: 'h-9 w-9 text-xs',
        md: 'h-11 w-11 text-sm',
        lg: 'h-24 w-24 text-2xl',
    };

    const avatar = staff?.avatarBase64;

    useEffect(() => {
        setImageError(false);
    }, [avatar]);

    const src = avatar
        ? avatar.startsWith('data:') || avatar.startsWith('http')
            ? avatar
            : `data:image/jpeg;base64,${avatar}`
        : '';

    return (
        <div
            className={`${sizes[size]} flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-orange-100 font-bold text-orange-600 ring-2 ring-white`}
        >
            {src && !imageError ? (
                <img
                    src={src}
                    alt={staff.full_name}
                    className="h-full w-full object-cover"
                    onError={() => setImageError(true)}
                />
            ) : (
                getInitials(staff?.full_name)
            )}
        </div>
    );
}
