// Защита от повторного объявления
if (typeof window.LeftColumn !== 'undefined') {
    // Компонент уже загружен, выходим
} else {

// Инициализация Supabase клиента
const supabaseUrl = 'https://znbjhjgrzyqlmortnsang.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpuYmpoamdyenlxbW9ydG5zYW5nIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE2MzcxOTAsImV4cCI6MjA4NzIxMzE5MH0.2K1qazyFqzr5Of2vUR3vDZCLydcVTviThzZ975N8HxU';

// Проверяем наличие Supabase
if (!window.supabase) {
    console.error('Supabase library not loaded!');
}

// Используем другое имя, не 'supabase'
const supabaseClient = window.supabase?.createClient(supabaseUrl, supabaseKey);

if (!supabaseClient) {
    console.error('Failed to create Supabase client');
}

// Получаем Chart.js из глобальной переменной
const ChartLibrary = window.Chart;

// Функция для генерации тестовых данных
function generateMockData() {
    const data = [];
    const now = new Date();
    let yesPrice = 0.43;
    
    for (let i = 30; i >= 0; i--) {
        const timestamp = new Date(now);
        timestamp.setDate(timestamp.getDate() - i);
        
        yesPrice = yesPrice + (Math.random() - 0.5) * 0.05;
        yesPrice = Math.min(0.98, Math.max(0.02, yesPrice));
        
        data.push({
            id: i,
            timestamp: timestamp.toISOString(),
            yes_price: Number(yesPrice.toFixed(3)),
            no_price: Number((1 - yesPrice).toFixed(3)),
            volume: Math.floor(Math.random() * 1000000)
        });
    }
    return data;
}

// Компонент LeftColumn
function LeftColumn({ selectedOutcome, onOutcomeChange }) {
    const chartRef = React.useRef(null);
    const chartInstance = React.useRef(null);
    const [timeframe, setTimeframe] = React.useState('24H');
    const [prices, setPrices] = React.useState({ yes: 0.43, no: 0.57 });
    const [activeTab, setActiveTab] = React.useState('news');
    const [chartData, setChartData] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [lastUpdated, setLastUpdated] = React.useState(null);
    const [error, setError] = React.useState(null);
    const [debugInfo, setDebugInfo] = React.useState('');

    // Функция для получения данных графика из Supabase
    const fetchChartData = async () => {
        try {
            setLoading(true);
            setError(null);
            setDebugInfo('Fetching data from Supabase...');
            
            // Проверяем клиент
            if (!supabaseClient) {
                throw new Error('Supabase client not initialized');
            }
            
            // Проверяем соединение
            setDebugInfo('Checking connection...');
            
            // Получаем данные за последние 30 дней
            const thirtyDaysAgo = new Date();
            thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
            
            setDebugInfo(`Fetching data since ${thirtyDaysAgo.toLocaleDateString()}`);
            
            const { data, error } = await supabaseClient
                .from('market_prices')
                .select('*')
                .gte('timestamp', thirtyDaysAgo.toISOString())
                .order('timestamp', { ascending: true });

            if (error) {
                setDebugInfo(`Supabase error: ${error.message} (${error.code})`);
                throw error;
            }

            if (data && data.length > 0) {
                setDebugInfo(`Loaded ${data.length} records from Supabase`);
                const latestPrice = data[data.length - 1];
                setPrices({
                    yes: latestPrice.yes_price,
                    no: latestPrice.no_price
                });
                
                setChartData(data);
                setLastUpdated(new Date());
                setError(null);
            } else {
                setDebugInfo('No data found in Supabase, using mock data');
                console.log('No data found, using mock data');
                setChartData(generateMockData());
            }
        } catch (error) {
            // Подробное логирование ошибки
            console.error('=== Supabase Error Details ===');
            console.error('Error name:', error.name);
            console.error('Error message:', error.message);
            console.error('Error code:', error.code);
            console.error('Error details:', error.details);
            console.error('Error hint:', error.hint);
            console.error('Full error object:', error);
            
            // Формируем понятное сообщение для пользователя
            let userMessage = 'Ошибка загрузки данных. ';
            let debugMessage = '';
            
            if (error.message?.includes('Failed to fetch')) {
                userMessage += 'Не удалось соединиться с сервером. Проверьте CORS настройки в Supabase.';
                debugMessage = 'CORS error or network issue';
            } else if (error.code === 'PGRST301') {
                userMessage += 'Таблица "market_prices" не найдена.';
                debugMessage = 'Table not found';
            } else if (error.code === '42P01') {
                userMessage += 'Таблица не существует.';
                debugMessage = 'Relation does not exist';
            } else {
                userMessage += error.message || 'Неизвестная ошибка';
                debugMessage = error.message;
            }
            
            setError(userMessage);
            setDebugInfo(`Error: ${debugMessage}`);
            
            // Используем тестовые данные при ошибке
            console.log('Using mock data due to error');
            setChartData(generateMockData());
        } finally {
            setLoading(false);
        }
    };

    // Первоначальная загрузка
    React.useEffect(() => {
        fetchChartData();
        const dailyInterval = setInterval(fetchChartData, 86400000);
        return () => clearInterval(dailyInterval);
    }, []);

    // Симуляция live price updates
    React.useEffect(() => {
        const interval = setInterval(() => {
            const change = (Math.random() - 0.5) * 0.01;
            setPrices(prev => ({
                yes: Number((prev.yes + change).toFixed(3)),
                no: Number((prev.no - change).toFixed(3))
            }));
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    // Отрисовка графика
    React.useEffect(() => {
        if (!chartRef.current || chartData.length === 0 || !ChartLibrary) return;

        const ctx = chartRef.current.getContext('2d');

        const labels = chartData.map(item => {
            const date = new Date(item.timestamp);
            return timeframe === '24H' || timeframe === '1Ч' 
                ? date.toLocaleTimeString() 
                : date.toLocaleDateString();
        });
        
        const yesPrices = chartData.map(item => item.yes_price);
        const noPrices = chartData.map(item => item.no_price);

        if (chartInstance.current) {
            chartInstance.current.destroy();
        }

        const datasets = [
            {
                label: 'Цена ДА',
                data: yesPrices,
                borderColor: '#3b82f6',
                backgroundColor: (context) => {
                    const ctx = context.chart.ctx;
                    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
                    gradient.addColorStop(0, 'rgba(59, 130, 246, 0.2)');
                    gradient.addColorStop(1, 'rgba(59, 130, 246, 0)');
                    return gradient;
                },
                borderWidth: 2,
                pointRadius: 0,
                pointHoverRadius: 4,
                pointHoverBackgroundColor: '#3b82f6',
                pointHoverBorderColor: '#fff',
                pointHoverBorderWidth: 2,
                tension: 0.4,
                fill: true,
                hidden: selectedOutcome === 'NO'
            },
            {
                label: 'Цена НЕТ',
                data: noPrices,
                borderColor: '#ef4444',
                backgroundColor: (context) => {
                    const ctx = context.chart.ctx;
                    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
                    gradient.addColorStop(0, 'rgba(239, 68, 68, 0.2)');
                    gradient.addColorStop(1, 'rgba(239, 68, 68, 0)');
                    return gradient;
                },
                borderWidth: 2,
                pointRadius: 0,
                pointHoverRadius: 4,
                pointHoverBackgroundColor: '#ef4444',
                pointHoverBorderColor: '#fff',
                pointHoverBorderWidth: 2,
                tension: 0.4,
                fill: true,
                hidden: selectedOutcome === 'YES'
            }
        ];

        chartInstance.current = new ChartLibrary(ctx, {
            type: 'line',
            data: { labels, datasets },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                        backgroundColor: '#fff',
                        titleColor: '#111827',
                        bodyColor: '#4b5563',
                        borderColor: '#e5e7eb',
                        borderWidth: 1,
                        padding: 12,
                        cornerRadius: 8,
                        callbacks: {
                            label: (context) => `${context.dataset.label || ''}: ${context.parsed.y.toFixed(2)} USDT`
                        }
                    }
                },
                scales: {
                    x: { 
                        display: true,
                        grid: { display: false },
                        ticks: { maxTicksLimit: 6, color: '#9ca3af', font: { size: 10 } }
                    },
                    y: {
                        position: 'right',
                        grid: { color: '#f3f4f6', drawBorder: false },
                        ticks: { color: '#9ca3af', font: { size: 10 }, callback: (value) => value.toFixed(2) },
                        border: { display: false },
                        min: 0,
                        max: 1
                    }
                },
                interaction: { mode: 'nearest', axis: 'x', intersect: false }
            }
        });

        return () => {
            if (chartInstance.current) chartInstance.current.destroy();
        };
    }, [chartData, selectedOutcome]);

    // Обновление при изменении timeframe
    React.useEffect(() => {
        if (!chartData.length || !chartInstance.current) return;

        const filterDataByTimeframe = () => {
            const now = new Date();
            let filterDate = new Date();

            switch(timeframe) {
                case '1Ч':
                    filterDate.setHours(now.getHours() - 1);
                    break;
                case '24Ч':
                    filterDate.setDate(now.getDate() - 1);
                    break;
                case '7Д':
                    filterDate.setDate(now.getDate() - 7);
                    break;
                case '30Д':
                    filterDate.setDate(now.getDate() - 30);
                    break;
                case 'ВСЁ':
                    return chartData;
                default:
                    filterDate.setDate(now.getDate() - 1);
            }

            return chartData.filter(item => new Date(item.timestamp) >= filterDate);
        };

        const filteredData = filterDataByTimeframe();
        
        if (filteredData.length > 0) {
            const labels = filteredData.map(item => {
                const date = new Date(item.timestamp);
                return timeframe === '24H' || timeframe === '1Ч' 
                    ? date.toLocaleTimeString() 
                    : date.toLocaleDateString();
            });
            
            chartInstance.current.data.labels = labels;
            chartInstance.current.data.datasets[0].data = filteredData.map(item => item.yes_price);
            chartInstance.current.data.datasets[1].data = filteredData.map(item => item.no_price);
            chartInstance.current.update();
        }
    }, [timeframe, chartData]);

    // Расчет изменения цены
    const calculatePriceChange = () => {
        if (chartData.length < 2) return { yes: 0, no: 0 };
        const firstPrice = chartData[0];
        const lastPrice = chartData[chartData.length - 1];
        return {
            yes: ((lastPrice.yes_price - firstPrice.yes_price) / firstPrice.yes_price * 100).toFixed(1),
            no: ((lastPrice.no_price - firstPrice.no_price) / firstPrice.no_price * 100).toFixed(1)
        };
    };

    const priceChanges = calculatePriceChange();

    const posts = [
        {
            id: 1,
            author: 'Bloomberg',
            isOfficial: true,
            time: '20 мин',
            content: 'Переговоры в Женеве переходят в закрытую стадию. Источники сообщают о подготовке чернового варианта меморандума.',
        },
        {
            id: 2,
            author: 'Polymarket Whale',
            isOfficial: false,
            time: '45 мин',
            content: 'Покупка на 500k$ позиции "ДА" произошла 5 минут назад. Смартмани что-то знают?',
        }
    ];

    if (loading && chartData.length === 0) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-gray-500">Загрузка данных...</div>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-6 h-full">
            {/* Chart Card */}
            <div className="bg-white ring-1 ring-gray-200 rounded-lg p-6 shadow-sm flex flex-col min-h-[450px]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
                    <div>
                        <h2 className="text-lg font-medium text-gray-900">График цены</h2>
                        <div className="flex items-baseline gap-2 mt-1">
                            <span className="text-3xl font-semibold text-gray-900">{(prices.yes * 100).toFixed(1)}¢</span>
                            <span className={`text-sm font-medium ${priceChanges.yes >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                {priceChanges.yes >= 0 ? '+' : ''}{priceChanges.yes}%
                            </span>
                            <span className="text-sm text-gray-400 ml-2">сегодня</span>
                        </div>
                        {lastUpdated && (
                            <div className="text-xs text-gray-400 mt-1">
                                Обновлено: {lastUpdated.toLocaleDateString()}
                            </div>
                        )}
                        {/* ИСПРАВЛЕНО: Показываем ошибку как строку, а не объект */}
                        {error && (
                            <div className="text-xs text-red-500 mt-1 p-2 bg-red-50 rounded">
                                {typeof error === 'string' ? error : 'Ошибка подключения к Supabase'}
                            </div>
                        )}
                        {/* Добавляем отладочную информацию */}
                        {debugInfo && (
                            <div className="text-xs text-gray-400 mt-1">
                                Debug: {debugInfo}
                            </div>
                        )}
                    </div>
                    <div className="mt-4 sm:mt-0 flex p-1 bg-gray-50 rounded-md ring-1 ring-gray-100">
                        {['1Ч', '24Ч', '7Д', '30Д', 'ВСЁ'].map((tf) => (
                            <button
                                key={tf}
                                onClick={() => setTimeframe(tf)}
                                className={`px-3 py-1 rounded text-xs font-medium transition-all ${
                                    timeframe === tf 
                                    ? 'bg-white text-gray-900 shadow-sm ring-1 ring-gray-200' 
                                    : 'text-gray-500 hover:text-gray-900'
                                }`}
                            >
                                {tf}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="relative flex-1 w-full min-h-[300px]">
                    <canvas ref={chartRef}></canvas>
                </div>
            </div>

            {/* Остальная часть компонента без изменений */}
            {/* ... */}
            
        </div>
    );
}

// Делаем компонент глобальным
window.LeftColumn = LeftColumn;

} // Закрываем проверку на повторное объявление
