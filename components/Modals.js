function Modal({ isOpen, onClose, title, children }) {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-gray-900/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div 
                className="bg-white rounded-tremor-lg shadow-tremor-card w-full max-w-md overflow-hidden ring-1 ring-gray-200"
                onClick={e => e.stopPropagation()}
            >
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700 transition-colors">
                        <div className="icon-x text-xl"></div>
                    </button>
                </div>
                <div className="p-6">
                    {children}
                </div>
            </div>
        </div>
    );
}

function ProcessingModal({ isOpen, title, message, status = 'loading', onClose }) {
    if (!isOpen) return null;
    
    // status: 'loading' | 'success' | 'error'
    
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-tremor-lg shadow-tremor-card w-full max-w-sm p-8 text-center ring-1 ring-gray-200">
                <div className="flex justify-center mb-4">
                    {status === 'loading' && (
                        <div className="relative">
                            <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
                        </div>
                    )}
                    {status === 'success' && (
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center animate-in zoom-in duration-300">
                            <div className="icon-check text-3xl text-green-600"></div>
                        </div>
                    )}
                    {status === 'error' && (
                         <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center animate-in zoom-in duration-300">
                            <div className="icon-triangle-alert text-3xl text-red-600"></div>
                        </div>
                    )}
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 mb-6">{message}</p>
                
                {status !== 'loading' && (
                    <button 
                        onClick={onClose}
                        className="w-full py-2.5 bg-gray-900 hover:bg-gray-800 text-white rounded-lg font-medium transition-colors"
                    >
                        Закрыть
                    </button>
                )}
            </div>
        </div>
    );
}