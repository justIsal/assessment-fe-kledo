import React from 'react';

import type { Province, Regency, District } from '../types';

interface FilterSidebarProps {
  provinces: Province[];
  regencies: Regency[];
  districts: District[];
  selectedProvinceId: number | null;
  selectedRegencyId: number | null;
  selectedDistrictId: number | null;
  onProvinceChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  onRegencyChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  onDistrictChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  onReset: () => void;
}

export function FilterSidebar({
  provinces,
  regencies,
  districts,
  selectedProvinceId,
  selectedRegencyId,
  selectedDistrictId,
  onProvinceChange,
  onRegencyChange,
  onDistrictChange,
  onReset,
}: FilterSidebarProps) {
  return (
    <aside className="lg:col-span-1 p-6  h-fit">
      <h2 className="text-lg font-semibold mb-2">
        Filter Wilayah
      </h2>

      <div className="space-y-5">
        <div>
          <label htmlFor="province" className="block text-sm font-medium text-slate-700 mb-1.5">
            Provinsi
          </label>
          <select
            id="province"
            name="province"
            value={selectedProvinceId || ''}
            onChange={onProvinceChange}
            className="w-full border-slate-300 rounded-lg shadow-sm py-2.5 px-3 focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm bg-white border transition-colors hover:border-purple-500 cursor-pointer pr-3"
          >
            <option value="">Pilih Provinsi</option>
            {provinces.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="regency" className="block text-sm font-medium text-slate-700 mb-1.5">
            Kota/Kabupaten
          </label>
          <select
            id="regency"
            name="regency"
            value={selectedRegencyId || ''}
            onChange={onRegencyChange}
            disabled={!selectedProvinceId}
            className="w-full border-slate-300 rounded-lg shadow-sm py-2.5 px-3 focus:outline-none  focus:ring-purple-500 focus:border-purple-500 sm:text-sm bg-white border transition-colors hover:border-purple-300 disabled:bg-slate-50 disabled:text-slate-400 disabled:border-slate-200 disabled:cursor-not-allowed cursor-pointer"
          >
            <option value="">Pilih Kota/Kabupaten</option>
            {regencies.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="district" className="block text-sm font-medium text-slate-700 mb-1.5">
            Kecamatan
          </label>
          <select
            id="district"
            name="district"
            value={selectedDistrictId || ''}
            onChange={onDistrictChange}
            disabled={!selectedRegencyId}
            className="w-full border-slate-300 rounded-lg shadow-sm py-2.5 px-3 focus:outline-none  focus:ring-purple-500 focus:border-purple-500 sm:text-sm bg-white border transition-colors hover:border-purple-300 disabled:bg-slate-50 disabled:text-slate-400 disabled:border-slate-200 disabled:cursor-not-allowed cursor-pointer"
          >
            <option value="">Pilih Kecamatan</option>
            {districts.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </div>

        <div className="pt-6">
          <button
            type="button"
            onClick={onReset}
            className="w-full flex justify-center py-2.5 px-4 border rounded-lg shadow-sm text-sm font-semibold hover:text-white text-slate-600 border-purple-500 bg-white hover:bg-purple-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-800 transition-all active:scale-[0.98]"
          >
            Reset Filter
          </button>
        </div>
      </div>
    </aside>
  );
}
