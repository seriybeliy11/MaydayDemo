function Header() {
    return (
        <div className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
            <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-4">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    {/* Left: Branding & Title */}
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-sm shrink-0">
                            <div className="icon-globe text-xl"></div>
                        </div>
                        <div>
                             <div className="flex items-center gap-2 text-xs font-medium text-gray-500 uppercase tracking-wide mb-0.5">
                                <span>Политика</span>
                                <span className="text-gray-300">/</span>
                                <span>Геополитика</span>
                             </div>
                             <h1 className="text-xl font-bold text-gray-900 leading-tight">
                                Мирное соглашение на Украине 2026
                            </h1>
                        </div>
                    </div>

                    {/* Right: Meta Info (Tremor Badge Style) */}
                    <div className="flex flex-wrap items-center gap-3">
                         <div className="inline-flex items-center px-2.5 py-1 rounded-md bg-gray-50 border border-gray-200 text-xs font-medium text-gray-700">
                            <div className="icon-calendar w-3.5 h-3.5 mr-1.5 text-gray-400"></div>
                            Расчет: 31 дек 2026
                         </div>
                         <div className="inline-flex items-center px-2.5 py-1 rounded-md bg-green-50 border border-green-200 text-xs font-medium text-green-700">
                             <span className="relative flex h-2 w-2 mr-2">
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                            </span>
                            Торги идут
                         </div>
                         <div className="hidden sm:block w-px h-6 bg-gray-200 mx-1"></div>
                         <div className="flex items-center gap-6 text-sm">
                            <div>
                                <span className="text-gray-500 text-xs block">Объем</span>
                                <span className="font-semibold text-gray-900">$2.4M</span>
                            </div>
                            <div>
                                <span className="text-gray-500 text-xs block">Ликвидность</span>
                                <span className="font-semibold text-gray-900">$890K</span>
                            </div>
                         </div>
                    </div>
                </div>
            </div>
        </div>
    );
}