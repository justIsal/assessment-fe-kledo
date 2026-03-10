import React from 'react';
import { useLoaderData, useSearchParams } from 'react-router';
import type { RegionData } from './types';
import { Breadcrumb } from './components/Breadcrumb';
import { FilterSidebar } from './components/FilterSidebar';
import { MainContent } from './components/MainContent';

export default function App() {
  const data = useLoaderData() as RegionData;
  const [searchParams, setSearchParams] = useSearchParams();

  const getParamValue = (key: string) =>
    searchParams.get(key) ? Number(searchParams.get(key)) : null;
  
  const selectedProvinceId = getParamValue('province');
  const selectedRegencyId = getParamValue('regency');
  const selectedDistrictId = getParamValue('district');

  const provincesData = data.provinces;
  const regenciesData = selectedProvinceId
    ? data.regencies.filter((r) => r.province_id === selectedProvinceId)
    : [];
  const districtsData = selectedRegencyId
    ? data.districts.filter((d) => d.regency_id === selectedRegencyId)
    : [];

  const updateParamValue = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams);

    if (value) params.set(key, value);
    else params.delete(key);

    if (key === 'province') {
      params.delete('regency');
      params.delete('district');
    } else if (key === 'regency') {
      params.delete('district');
    }

    setSearchParams(params);
  };

  const handleProvinceChange = (e: React.ChangeEvent<HTMLSelectElement>) =>
    updateParamValue('province', e.target.value);
  const handleRegencyChange = (e: React.ChangeEvent<HTMLSelectElement>) =>
    updateParamValue('regency', e.target.value);
  const handleDistrictChange = (e: React.ChangeEvent<HTMLSelectElement>) =>
    updateParamValue('district', e.target.value);

  const handleReset = () => setSearchParams(new URLSearchParams());

  const selectedProvinceName = provincesData.find((p) => p.id === selectedProvinceId)?.name;
  const selectedRegencyName = regenciesData.find((r) => r.id === selectedRegencyId)?.name;
  const selectedDistrictName = districtsData.find((d) => d.id === selectedDistrictId)?.name;
  return (
    <div className="min-h-screen text-slate-800 font-sans">
      <div className="grid grid-cols-1 lg:grid-cols-4 min-h-screen">
        <aside className="lg:col-span-1 flex flex-col bg-slate-50 border-r border-slate-200 overflow-hidden">
          <div className="px-6 py-5 text-slate-800 border-b border-slate-200 flex items-center gap-3">
            <svg
              className="h-8 w-8 text-purple-500 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h1 className="text-xl font-bold leading-tight">Front End Assessment</h1>
          </div>

          <div className="p-2">
            <FilterSidebar
              provinces={provincesData}
              regencies={regenciesData}
              districts={districtsData}
              selectedProvinceId={selectedProvinceId}
              selectedRegencyId={selectedRegencyId}
              selectedDistrictId={selectedDistrictId}
              onProvinceChange={handleProvinceChange}
              onRegencyChange={handleRegencyChange}
              onDistrictChange={handleDistrictChange}
              onReset={handleReset}
            />
          </div>
        </aside>

        <div className="lg:col-span-3 flex flex-col bg-white overflow-hidden">
          <header className="px-8 py-5 flex items-center gap-3 text-slate-800 border-b border-slate-200">
            <Breadcrumb
              selectedProvinceName={selectedProvinceName}
              selectedRegencyName={selectedRegencyName}
              selectedDistrictName={selectedDistrictName}
            />
          </header>

          <div className="flex-1 p-8">
            <MainContent
              selectedProvinceName={selectedProvinceName}
              selectedRegencyName={selectedRegencyName}
              selectedDistrictName={selectedDistrictName}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
