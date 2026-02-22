function RightColumn({ selectedOutcome, onOutcomeChange }) {
    const [side, setSide] = React.useState('buy'); // buy | sell
    const [price, setPrice] = React.useState(selectedOutcome === 'YES' ? 0.43 : 0.57);
    const [amount, setAmount] = React.useState(1000);
    const [showConfirm, setShowConfirm] = React.useState(false);
    
    // Modal States
    const [showDeposit, setShowDeposit] = React.useState(false);
    const [showWithdraw, setShowWithdraw] = React.useState(false);
    const [processingState, setProcessingState] = React.useState(null); // { type: 'deposit'|'withdraw', status: 'loading'|'success' }
    const [modalAmount, setModalAmount] = React.useState('');

    React.useEffect(() => {
        setPrice(selectedOutcome === 'YES' ? 0.43 : 0.57);
    }, [selectedOutcome]);

    const total = price * amount;
    const fee = total * 0.005;
    const finalTotal = total + fee;

    const handleTrade = () => {
        setShowConfirm(true);
        setTimeout(() => setShowConfirm(false), 3000);
    };

    const handleFinancialAction = (type) => {
        // Close input modal
        if(type === 'deposit') setShowDeposit(false);
        else setShowWithdraw(false);

        // Open processing modal
        setProcessingState({ type, status: 'loading' });

        // Simulate API call
        setTimeout(() => {
            setProcessingState({ type, status: 'success' });
        }, 2000);
    };

    const getProcessingTitle = () => {
        if (!processingState) return '';
        if (processingState.status === 'loading') {
            return processingState.type === 'deposit' ? 'Зачисление средств...' : 'Обработка вывода...';
        }
        return processingState.type === 'deposit' ? 'Депозит зачислен!' : 'Средства выведены!';
    };

    return (
        <div className="flex flex-col gap-6 h-full relative">
            {/* Wallet Card - Tremor Style */}
            <div className="bg-white ring-1 ring-gray-200 rounded-lg p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-medium text-gray-500">Общий баланс</span>
                    <span className="inline-flex items-center px-2 py-1 rounded-md bg-green-50 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
                        +2.4%
                    </span>
                </div>
                <div className="text-3xl font-semibold text-gray-900 mb-6">
                    $12,450.75
                </div>
                <div className="grid grid-cols-2 gap-3">
                    <button 
                        onClick={() => setShowDeposit(true)}
                        className="flex items-center justify-center gap-2 w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-sm font-medium transition-colors shadow-sm"
                    >
                        <div className="icon-plus-circle w-4 h-4"></div>
                        Депозит
                    </button>
                    <button 
                        onClick={() => setShowWithdraw(true)}
                        className="flex items-center justify-center gap-2 w-full py-2 bg-white hover:bg-gray-50 text-gray-700 ring-1 ring-gray-300 rounded-md text-sm font-medium transition-colors shadow-sm"
                    >
                        <div className="icon-arrow-up-right w-4 h-4"></div>
                        Вывод
                    </button>
                </div>
            </div>

            {/* Trading Panel - Tremor Style */}
            <div className="flex-1 bg-white ring-1 ring-gray-200 rounded-lg p-6 shadow-sm flex flex-col">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-medium text-gray-900">Торговля</h3>
                    <div className="flex bg-gray-100 p-1 rounded-md">
                         <button 
                            onClick={() => setSide('buy')}
                            className={`px-3 py-1 text-sm font-medium rounded-sm transition-all ${
                                side === 'buy' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'
                            }`}
                        >
                            Купить
                        </button>
                        <button 
                            onClick={() => setSide('sell')}
                            className={`px-3 py-1 text-sm font-medium rounded-sm transition-all ${
                                side === 'sell' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'
                            }`}
                        >
                            Продать
                        </button>
                    </div>
                </div>

                {/* Outcome Toggle */}
                <div className="grid grid-cols-2 gap-3 mb-8">
                    <button 
                        onClick={() => onOutcomeChange('YES')}
                        className={`relative p-4 rounded-md border text-left transition-all ${
                            selectedOutcome === 'YES' 
                            ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500' 
                            : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                        }`}
                    >
                        <div className="text-sm font-medium text-gray-500 mb-1">ДА</div>
                        <div className="text-xl font-semibold text-gray-900">0.43</div>
                        {selectedOutcome === 'YES' && (
                            <div className="absolute top-2 right-2 icon-circle-check text-blue-600"></div>
                        )}
                    </button>
                    <button 
                        onClick={() => onOutcomeChange('NO')}
                        className={`relative p-4 rounded-md border text-left transition-all ${
                            selectedOutcome === 'NO' 
                            ? 'border-red-500 bg-red-50 ring-1 ring-red-500' 
                            : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                        }`}
                    >
                        <div className="text-sm font-medium text-gray-500 mb-1">НЕТ</div>
                        <div className="text-xl font-semibold text-gray-900">0.57</div>
                        {selectedOutcome === 'NO' && (
                            <div className="absolute top-2 right-2 icon-circle-check text-red-600"></div>
                        )}
                    </button>
                </div>

                {/* Sliders Area */}
                <div className="space-y-8 flex-1">
                    {/* Price Slider */}
                    <div>
                        <div className="flex justify-between mb-2">
                            <label className="text-sm font-medium text-gray-700">Цена заявки</label>
                            <span className="text-sm font-mono font-medium text-gray-900">{price.toFixed(2)} $</span>
                        </div>
                        <input 
                            type="range" 
                            min="0.01" 
                            max="0.99" 
                            step="0.01"
                            value={price}
                            onChange={(e) => setPrice(Number(e.target.value))}
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                        />
                        <div className="flex justify-between text-xs text-gray-400 mt-1">
                            <span>0.01</span>
                            <span>0.99</span>
                        </div>
                    </div>

                    {/* Amount Slider */}
                    <div>
                        <div className="flex justify-between mb-2">
                            <label className="text-sm font-medium text-gray-700">Количество</label>
                            <span className="text-sm font-mono font-medium text-gray-900">{formatNumber(amount)} шт</span>
                        </div>
                        <input 
                            type="range" 
                            min="1" 
                            max="10000" 
                            step="10"
                            value={amount}
                            onChange={(e) => setAmount(Number(e.target.value))}
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                        />
                        <div className="flex justify-between text-xs text-gray-400 mt-1">
                            <span>1</span>
                            <span>10k</span>
                        </div>
                    </div>
                </div>

                {/* Summary Box */}
                <div className="bg-gray-50 rounded-md p-4 mt-6 space-y-2 border border-gray-100">
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Стоимость</span>
                        <span className="font-medium text-gray-900">{total.toFixed(2)} $</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Потенц. выплата</span>
                        <span className="font-medium text-green-600">{(amount * 1).toFixed(2)} $</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">ROI</span>
                        <span className="font-medium text-green-600">{((1 - price) / price * 100).toFixed(1)}%</span>
                    </div>
                </div>

                {/* Action Button */}
                <button 
                    onClick={handleTrade}
                    className={`w-full mt-6 py-3 rounded-md text-white font-semibold text-sm shadow-sm transition-all transform active:scale-[0.98] ${
                        side === 'buy' 
                        ? 'bg-blue-600 hover:bg-blue-700' 
                        : 'bg-red-600 hover:bg-red-700'
                    }`}
                >
                    Разместить ордер ({side === 'buy' ? 'Купить' : 'Продать'})
                </button>
            </div>

            {/* Modals Implementation */}
            
            {/* Deposit Modal */}
            <Modal 
                isOpen={showDeposit} 
                onClose={() => setShowDeposit(false)} 
                title="Пополнение баланса"
            >
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Сумма пополнения (USDT)</label>
                        <div className="relative">
                            <input 
                                type="number" 
                                value={modalAmount}
                                onChange={(e) => setModalAmount(e.target.value)}
                                placeholder="0.00"
                                className="w-full pl-3 pr-10 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                            />
                            <div className="absolute right-3 top-2 text-gray-400 text-sm">USDT</div>
                        </div>
                    </div>
                    <div className="bg-blue-50 p-3 rounded-md text-sm text-blue-700">
                        <div className="flex gap-2">
                             <div className="icon-info w-4 h-4 mt-0.5"></div>
                             <p>Система перепроверяет данные перед зачислением. Спасибо за ожидание.</p>
                        </div>
                    </div>
                    <button 
                        onClick={() => handleFinancialAction('deposit')}
                        className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium"
                    >
                        Пополнить
                    </button>
                </div>
            </Modal>

            {/* Withdraw Modal */}
            <Modal 
                isOpen={showWithdraw} 
                onClose={() => setShowWithdraw(false)} 
                title="Вывод средств"
            >
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Сумма вывода (USDT)</label>
                        <div className="relative">
                            <input 
                                type="number" 
                                value={modalAmount}
                                onChange={(e) => setModalAmount(e.target.value)}
                                placeholder="0.00"
                                className="w-full pl-3 pr-10 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                            />
                            <div className="absolute right-3 top-2 text-gray-400 text-sm">USDT</div>
                        </div>
                        <div className="text-xs text-gray-500 mt-1">Доступно: 9,250.75 USDT</div>
                    </div>
                    <button 
                        onClick={() => handleFinancialAction('withdraw')}
                        className="w-full py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-md font-medium"
                    >
                        Запросить вывод
                    </button>
                </div>
            </Modal>

            {/* Processing Modal */}
            <ProcessingModal 
                isOpen={!!processingState} 
                title={getProcessingTitle()}
                message={processingState?.status === 'loading' ? 'Пожалуйста, не закрывайте страницу...' : 'Операция успешно выполнена.'}
                status={processingState?.status}
                onClose={() => setProcessingState(null)}
            />

            {/* Trade Confirm Toast (Absolute overlay on panel) */}
            {showConfirm && (
                <div className="absolute top-0 left-0 right-0 z-10 mx-6 mt-20">
                    <div className="bg-gray-900 text-white px-4 py-3 rounded-md shadow-lg flex items-center gap-3 animate-in slide-in-from-top-2 fade-in">
                        <div className="icon-circle-check text-green-400 text-xl"></div>
                        <div>
                            <p className="font-medium text-sm">Ордер успешно создан</p>
                            <p className="text-xs text-gray-400">Исполнено по {price}</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}