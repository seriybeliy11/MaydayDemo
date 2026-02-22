// Format currency
const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(value).replace('$', '$'); // Keep $ or customize
};

const formatPrice = (value) => {
    return value.toFixed(2);
};

const formatNumber = (num) => {
    return new Intl.NumberFormat('en-US').format(num);
};