// Important: DO NOT remove this `ErrorBoundary` component.
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Что-то пошло не так</h1>
            <p className="text-gray-600 mb-4">Мы сожалеем, но произошла непредвиденная ошибка.</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-black text-white rounded-lg"
            >
              Перезагрузить страницу
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  const [selectedOutcome, setSelectedOutcome] = React.useState('YES'); // 'YES' or 'NO'

  return (
    <div className="min-h-screen flex flex-col" data-name="app" data-file="app.js">
        <Header />
        
        <main className="flex-1 max-w-[1600px] w-full mx-auto px-4 py-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
                
                {/* Left: Charts, Quotes, News (75% -> 9/12 cols) */}
                <div className="lg:col-span-9 flex flex-col h-full">
                    <LeftColumn 
                        selectedOutcome={selectedOutcome} 
                        onOutcomeChange={setSelectedOutcome} 
                    />
                </div>

                {/* Right: Trading Terminal (25% -> 3/12 cols) */}
                <div className="lg:col-span-3 flex flex-col h-full">
                    <RightColumn 
                        selectedOutcome={selectedOutcome} 
                        onOutcomeChange={setSelectedOutcome} 
                    />
                </div>

            </div>
        </main>

        <footer className="border-t border-gray-200 mt-12 py-8 bg-white">
            <div className="max-w-[1600px] mx-auto px-4 text-xs text-gray-500 flex flex-col md:flex-row justify-between gap-4">
                <div className="space-y-2">
                    <p>© 2026 Prediction Market. Все права защищены.</p>
                    <div className="flex gap-4">
                        <a href="#" className="hover:text-gray-900">Правила расчета</a>
                        <a href="#" className="hover:text-gray-900">Комиссии</a>
                        <a href="#" className="hover:text-gray-900">Условия</a>
                    </div>
                </div>
                <div className="font-mono text-right">
                  Mayday May Day
                </div>
            </div>
        </footer>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);