import React from 'react';
import { Camera, ShieldCheck, IdCard, Building2, BriefcaseBusiness, CalendarDays } from 'lucide-react';
import avatarDefault from '../../../assets/default-avatar.jpg';
import { avatarSrc, STATUS, dateDisplay } from './profileUtils';
import Info from './ProfileInfo';
export default function ProfileCard({ profile, busy, editing, fileRef, chooseAvatar }) {
    const status = profile?.statusAccount ?? profile?.status_account;
    const staffId = profile?.id_user;

    return (
        <section className="self-start overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="h-28 bg-gradient-to-br from-orange-500 via-orange-600 to-amber-500" />
            <div className="px-5 pb-5">
                <div className="relative -mt-12 w-fit">
                    <img
                        src={avatarSrc(profile.avatarBase64)}
                        onError={(e) => {
                            if (e.currentTarget.src !== avatarDefault) e.currentTarget.src = avatarDefault;
                        }}
                        alt="Ảnh đại diện"
                        className="h-24 w-24 rounded-full border-4 border-white bg-white object-cover shadow"
                    />
                    <button
                        type="button"
                        title="Đổi ảnh đại diện"
                        disabled={busy || editing}
                        onClick={() => fileRef.current?.click()}
                        className="absolute bottom-0 right-0 rounded-full border-2 border-white bg-orange-600 p-2 text-white disabled:opacity-50"
                    >
                        <Camera size={17} />
                    </button>
                </div>
                <input
                    ref={fileRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={chooseAvatar}
                />
                <h2 className="mt-4 break-words text-xl font-bold text-slate-900">
                    {profile.full_name || 'Nhân viên'}
                </h2>
                <p className="mt-1 text-sm text-slate-500">{profile.position || 'Nhân viên KingTech'}</p>
                <span
                    className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}
                >
                    <ShieldCheck size={14} />
                    {STATUS[status] || status || 'Chưa xác định'}
                </span>
                <div className="mt-5 space-y-3 border-t border-slate-100 pt-5">
                    <Info icon={IdCard} label="ID nhân viên" value={staffId} />
                    <Info icon={Building2} label="Phòng ban" value={profile.department} />
                    <Info icon={BriefcaseBusiness} label="Chức vụ" value={profile.position} />
                    <Info icon={CalendarDays} label="Ngày vào làm" value={dateDisplay(profile.hiredAt)} />
                    <Info icon={ShieldCheck} label="Trạng thái nhân viên" value={profile.status_staff} />
                </div>
            </div>
        </section>
    );
}
