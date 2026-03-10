import React from 'react';

interface BreadcrumbProps {
  selectedProvinceName?: string;
  selectedRegencyName?: string;
  selectedDistrictName?: string;
}

export function Breadcrumb({
  selectedProvinceName,
  selectedRegencyName,
  selectedDistrictName,
}: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="mt-3">
      <ol className="breadcrumb flex items-center space-x-2 text-sm text-slate-500">
        <li>Beranda</li>
        {selectedProvinceName && (
          <>
            <li>
              <span className="mx-2 text-slate-400">/</span>
            </li>
            <li className={!selectedRegencyName ? 'font-semibold text-sky-600' : ''}>
              {selectedProvinceName}
            </li>
          </>
        )}
        {selectedRegencyName && (
          <>
            <li>
              <span className="mx-2 text-slate-400">/</span>
            </li>
            <li className={!selectedDistrictName ? 'font-semibold text-sky-600' : ''}>
              {selectedRegencyName}
            </li>
          </>
        )}
        {selectedDistrictName && (
          <>
            <li>
              <span className="mx-2 text-slate-400">/</span>
            </li>
            <li className="font-semibold text-sky-600">{selectedDistrictName}</li>
          </>
        )}
      </ol>
    </nav>
  );
}
