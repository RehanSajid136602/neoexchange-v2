import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export function formatCurrency(value: number, currency: string) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency,
        minimumFractionDigits: 2,
        maximumFractionDigits: 4,
    }).format(value);
}

export function formatCurrencyDisplay(value: number) {
    if (value >= 1000000) {
        return (value / 1000000).toFixed(2) + 'M';
    } else if (value >= 1000) {
        return (value / 1000).toFixed(2) + 'K';
    } else {
        return new Intl.NumberFormat('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(value);
    }
}

export function getRandomCurrency(exclude?: string): string {
    const currencies = [
        'USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD', 'BRL', 'INR', 'CNY', 'CHF',
        'PKR', 'AED', 'SAR', 'SGD', 'HKD', 'MXN', 'RUB', 'TRY', 'ZAR', 'KRW',
        'NZD', 'SEK', 'NOK', 'DKK', 'MYR', 'THB', 'IDR', 'PHP', 'ILS', 'ARS',
        'CLP', 'COP', 'EGP', 'VND', 'KWD'
    ];
    const filtered = exclude ? currencies.filter(c => c !== exclude) : currencies;
    return filtered[Math.floor(Math.random() * filtered.length)];
}
