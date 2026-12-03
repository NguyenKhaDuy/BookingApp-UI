import { MapPin } from 'lucide-react';
import Section from './Section.jsx';

export default function DetailLocations({ locations }) {
    return (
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
    );
}
