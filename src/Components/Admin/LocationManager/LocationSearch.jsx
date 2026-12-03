import React from 'react';
import { Search } from 'lucide-react';

export default function LocationSearch({ search, setSearch }) {
    return (
        <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 text-gray-500" />
            <input
                placeholder="Tìm kiếm..."
                className="w-80 rounded-lg border py-2 pl-9 pr-3 focus:outline-none focus:ring focus:ring-orange-300"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
        </div>
    );
}
