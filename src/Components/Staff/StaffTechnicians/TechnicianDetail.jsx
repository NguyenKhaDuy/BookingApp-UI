import React from 'react';
import { UserRound, Wallet, Wrench, ShieldCheck, MapPin, CalendarDays, Star } from 'lucide-react';
import { imageSrc, display, statusStyle, statusText, accountOf, ACCOUNT, money } from './technicianUtils';
import AccountBadge from './AccountBadge';
import Info from './Info';
import Section from './Section';
export default function TechnicianDetail({ data }) {
    const services = Array.isArray(data.technicianServiceDTOS) ? data.technicianServiceDTOS : [];
    const skills = Array.isArray(data.nameSkillTechnician) ? data.nameSkillTechnician : [];
    const locations = Array.isArray(data.locationTechnicianDTOS) ? data.locationTechnicianDTOS : [];
    const schedules = Array.isArray(data.technicianScheduleDTOS) ? data.technicianScheduleDTOS : [];
    const ratings = Array.isArray(data.ratingDTOS) ? data.ratingDTOS : [];
    const wallet = data.technicianWalletDTO;
    const banks = wallet?.linkBankAccountDTOS || [];
    return (
        <>
            <div className="flex items-center gap-4 border-b pb-5">
                <img
                    src={imageSrc(data.avatarBase64)}
                    alt="Ảnh kỹ thuật viên"
                    className="h-20 w-20 rounded-full border object-cover"
                />
                <div className="min-w-0 flex-1">
                    <h2 className="text-xl font-bold text-gray-900">{display(data.full_name)}</h2>
                    <p className="break-all text-sm text-gray-600">{display(data.email)}</p>
                    <p className="text-sm text-gray-600">{display(data.phone_number)}</p>
                    <span
                        className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${statusStyle(data.status_technician)}`}
                    >
                        {statusText(data.status_technician)}
                    </span>
                    <div className="mt-2">
                        <AccountBadge value={accountOf(data)} />
                    </div>
                </div>
            </div>
            <Section title="Thông tin kỹ thuật viên" icon={UserRound}>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Info label="Mã kỹ thuật viên" value={data.id_user} />
                    <Info label="Giới tính" value={data.gender} />
                    <Info label="Ngày sinh" value={data.dob} />
                    <Info label="Địa chỉ" value={data.address} />
                    <Info label="Khu vực làm việc" value={data.working_area} />
                    <Info
                        label="Kinh nghiệm"
                        value={data.experience_year == null ? null : `${data.experience_year} năm`}
                    />
                    <Info label="Cấp độ" value={data.level} />
                    <Info label="Hiệu suất" value={data.efficiency == null ? null : `${data.efficiency}%`} />
                    <Info label="Đánh giá tổng" value={data.total_star == null ? null : `${data.total_star} sao`} />
                    <Info label="Trạng thái làm việc" value={statusText(data.status_technician)} />
                    <Info label="Trạng thái tài khoản" value={ACCOUNT[accountOf(data)]?.[0] || 'Chưa xác định'} />
                    <Info label="Ngày tạo" value={data.created_at} />
                    <Info label="Cập nhật gần nhất" value={data.updated_at} />
                </div>
            </Section>
            <Section title="Nhân viên đã thêm kỹ thuật viên" icon={UserRound}>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Info label="Tên nhân viên" value={data.staffName || 'Chưa có thông tin'} />
                    <Info label="ID nhân viên" value={data.staffId || 'Chưa có thông tin'} />
                </div>
            </Section>
            <Section title="Công nợ và ví KingTech Pay" icon={Wallet}>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-orange-200 bg-orange-50 p-4">
                        <div className="text-sm text-orange-700">Công nợ kỹ thuật viên</div>
                        <div className="mt-1 text-xl font-bold text-orange-700">{money(data.technician_debt)}</div>
                    </div>
                    <div className="rounded-xl border bg-gray-50 p-4">
                        <div className="text-sm text-gray-600">Số dư ví</div>
                        <div className="mt-1 text-xl font-bold text-gray-800">
                            {wallet ? money(wallet.balance) : 'Chưa có thông tin ví'}
                        </div>
                    </div>
                </div>
                {wallet && (
                    <div className="mt-3 space-y-2 rounded-xl border p-4 text-sm">
                        <p>
                            <b>Mã ví:</b> <span className="break-all">{display(wallet.idWallet)}</span>
                        </p>
                        <p>
                            <b>Chủ ví:</b> {display(wallet.technician_name)}
                        </p>
                        <p>
                            <b>Ngân hàng liên kết:</b>
                        </p>
                        {banks.length ? (
                            banks.map((bank, i) => (
                                <div key={i} className="rounded bg-gray-50 p-2">
                                    {display(bank.bank_name || bank.bank_code)} —{' '}
                                    {display(bank.account_no || bank.account_number)}
                                </div>
                            ))
                        ) : (
                            <p className="text-gray-500">Chưa liên kết ngân hàng</p>
                        )}
                    </div>
                )}
            </Section>
            <Section title="Dịch vụ nhận sửa chữa" icon={Wrench}>
                {services.length ? (
                    <div className="flex flex-wrap gap-2">
                        {services.map((s, i) => (
                            <span
                                key={s.id_service || i}
                                className="rounded-lg bg-orange-50 px-3 py-2 text-sm text-orange-700"
                            >
                                {display(s.name_service)}
                            </span>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-gray-500">Chưa đăng ký dịch vụ</p>
                )}
            </Section>
            <Section title="Kỹ năng" icon={ShieldCheck}>
                {skills.length ? (
                    <div className="flex flex-wrap gap-2">
                        {skills.map((s, i) => (
                            <span key={i} className="rounded-lg bg-blue-50 px-3 py-2 text-sm text-blue-700">
                                {typeof s === 'string' ? s : display(s.name_skill || s.name)}
                            </span>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-gray-500">Chưa có kỹ năng</p>
                )}
            </Section>
            <Section title={`Địa bàn hoạt động (${locations.length})`} icon={MapPin}>
                {locations.length ? (
                    <div className="grid max-h-44 grid-cols-1 gap-2 overflow-y-auto sm:grid-cols-2">
                        {locations.map((loc, i) => (
                            <div key={i} className="rounded-lg border p-3 text-sm text-gray-700">
                                {[loc.ward, loc.district, loc.conscious].filter(Boolean).join(', ') || 'Chưa cập nhật'}
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-gray-500">Chưa đăng ký địa bàn</p>
                )}
            </Section>
            <Section title={`Lịch làm việc (${schedules.length})`} icon={CalendarDays}>
                {schedules.length ? (
                    <div className="max-h-56 space-y-2 overflow-y-auto">
                        {schedules.map((s, i) => (
                            <div
                                key={s.idSchedule || i}
                                className="flex justify-between gap-3 rounded-lg border p-3 text-sm"
                            >
                                <div>
                                    <div className="font-semibold">{display(s.date)}</div>
                                    <div className="mt-1 text-gray-500">
                                        {display(s.time_start)} – {display(s.time_end)}
                                    </div>
                                </div>
                                <span
                                    className={`shrink-0 self-start rounded-full px-2 py-1 text-xs ${statusStyle(s.status_code)}`}
                                >
                                    {statusText(s.status_code)}
                                </span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-gray-500">Chưa có lịch làm việc</p>
                )}
            </Section>
            <Section title={`Đánh giá khách hàng (${ratings.length})`} icon={Star}>
                {ratings.length ? (
                    <div className="max-h-64 space-y-3 overflow-y-auto">
                        {ratings.map((r, i) => (
                            <div key={r.id_rating || i} className="flex gap-3 rounded-lg border p-3">
                                <img
                                    src={imageSrc(r.avatarBase64)}
                                    alt="Người đánh giá"
                                    className="h-10 w-10 rounded-full object-cover"
                                />
                                <div className="min-w-0">
                                    <div className="font-medium">{display(r.full_name || r.customer_name)}</div>
                                    <div className="text-yellow-500">
                                        {'★'.repeat(Math.max(0, Math.min(5, Number(r.stars) || 0)))}{' '}
                                        <span className="text-xs text-gray-500">({display(r.stars)}/5)</span>
                                    </div>
                                    <p className="text-sm text-gray-700">{display(r.comment)}</p>
                                    <p className="mt-1 text-xs text-gray-400">{display(r.created_at)}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-gray-500">Chưa có đánh giá</p>
                )}
            </Section>
        </>
    );
}
