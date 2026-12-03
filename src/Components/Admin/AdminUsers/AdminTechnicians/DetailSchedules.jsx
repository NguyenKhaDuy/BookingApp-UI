import { CalendarDays } from 'lucide-react';
import { display, statusStyle, statusText } from './technicianUtils.js';
import Section from './Section.jsx';

export default function DetailSchedules({ schedules }) {
    return (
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
    );
}
