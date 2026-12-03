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
export default function FormField({
    label,
    name,
    value,
    onChange,
    error,
    icon: Icon,
    type = 'text',
    placeholder,
    required = false,
    options,
    max,
}) {
    const className = `w-full min-w-0 max-w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:ring-4 focus:ring-orange-100 ${
        Icon ? 'pl-10' : ''
    } ${error ? 'border-red-400' : 'border-slate-200 focus:border-orange-500'}`;

    return (
        <div className="min-w-0">
            <label htmlFor={`staff-${name}`} className="mb-2 block text-sm font-semibold text-slate-700">
                {label}

                {required && <span className="ml-1 text-red-500">*</span>}
            </label>

            <div className="relative min-w-0">
                {Icon && (
                    <Icon
                        size={17}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                )}

                {options ? (
                    <select
                        id={`staff-${name}`}
                        name={name}
                        value={value || ''}
                        onChange={onChange}
                        className={`${className} truncate`}
                    >
                        <option value="">-- Chọn {label.toLowerCase()} --</option>

                        {options.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                ) : (
                    <input
                        id={`staff-${name}`}
                        name={name}
                        type={type}
                        value={value || ''}
                        onChange={onChange}
                        placeholder={placeholder}
                        max={max}
                        className={className}
                    />
                )}
            </div>

            {name === 'status_id' && value && (
                <p className="mt-1 break-words text-xs leading-relaxed text-slate-500">
                    {options?.find((option) => String(option.value) === String(value))?.label}
                </p>
            )}

            {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
        </div>
    );
}
