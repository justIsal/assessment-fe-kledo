import React from 'react';

interface MainContentProps {
  selectedProvinceName?: string;
  selectedRegencyName?: string;
  selectedDistrictName?: string;
}

export function MainContent({
  selectedProvinceName,
  selectedRegencyName,
  selectedDistrictName,
}: MainContentProps) {
  let title = 'Tidak ada yang dipilih';
  let chips = null;

  if (selectedDistrictName) {
    title = 'Wilayah Terpilih Lengkap';
    chips = (
      <>
        <span className="text-slate-700">{selectedProvinceName}</span>
        <span className="text-slate-300">/</span>
        <span className="text-slate-700">{selectedRegencyName}</span>
        <span className="text-slate-300">/</span>
        <span className="text-sky-700">{selectedDistrictName}</span>
      </>
    );
  } else if (selectedRegencyName) {
    title = 'Pilih Kecamatan';
    chips = (
      <>
        <span className="text-slate-700">{selectedProvinceName}</span>
        <span className="text-slate-300">/</span>
        <span className="text-indigo-700">{selectedRegencyName}</span>
      </>
    );
  } else if (selectedProvinceName) {
    title = 'Pilih Kota/Kabupaten';
    chips = <span className="text-indigo-700">{selectedProvinceName}</span>;
  }

  return (
    <main className="lg:col-span-3 p-4 md:p-10">
      <div className="p-8 flex flex-col items-center justify-center text-center min-h-[355px] relative overflow-hidden">
        <div className="flex flex-col items-center justify-center text-center">
          <h3
            className={`font-semibold tracking-tight text-slate-900 mb-2 ${selectedDistrictName ? 'text-2xl' : 'text-xl font-medium'}`}
          >
            {title}
          </h3>

          {chips && (
            <div className="inline-flex flex-wrap items-center justify-center gap-2 bg-white px-5 py-2 rounded-full shadow-sm ring-1 ring-slate-200 text-lg font-medium">
              {chips}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
