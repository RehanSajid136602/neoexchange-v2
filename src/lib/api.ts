export interface ExchangeRates {
  base_code: string;
  rates: Record<string, number>;
  time_last_update_utc: string;
}

export async function getExchangeRates(base: string = 'USD'): Promise<ExchangeRates> {
  try {
    const response = await fetch(`https://open.er-api.com/v6/latest/${base}`, {
      next: { revalidate: 3600 } // Cache for 1 hour on the server
    });
    
    if (!response.ok) {
        if (response.status === 404) throw new Error(`Currency ${base} not found in the grid.`);
        if (response.status === 429) throw new Error('Data stream rate-limited. Try later.');
        throw new Error('Failed to synchronize with market data.');
    }
    
    return response.json();
  } catch (error) {
    console.error("API Sync Error:", error);
    throw error instanceof Error ? error : new Error('Connection to financial node lost.');
  }
}

export const CURRENCY_DATA: Record<string, { flag: string; name: string; colors: string[] }> = {
  USD: { flag: '🇺🇸', name: 'US Dollar', colors: ['#3b82f6', '#ffffff', '#ef4444'] },
  EUR: { flag: '🇪🇺', name: 'Euro', colors: ['#3b82f6', '#fbbf24'] },
  GBP: { flag: '🇬🇧', name: 'British Pound', colors: ['#1e3a8a', '#ffffff', '#ef4444'] },
  JPY: { flag: '🇯🇵', name: 'Japanese Yen', colors: ['#ffffff', '#ef4444'] },
  CAD: { flag: '🇨🇦', name: 'Canadian Dollar', colors: ['#ef4444', '#ffffff'] },
  AUD: { flag: '🇦🇺', name: 'Australian Dollar', colors: ['#00008b', '#ffffff', '#ef4444'] },
  BRL: { flag: '🇧🇷', name: 'Brazilian Real', colors: ['#22c55e', '#eab308'] },
  INR: { flag: '🇮🇳', name: 'Indian Rupee', colors: ['#ff9933', '#ffffff', '#128807'] },
  CNY: { flag: '🇨🇳', name: 'Chinese Yuan', colors: ['#de2910', '#ffde00'] },
  CHF: { flag: '🇨🇭', name: 'Swiss Franc', colors: ['#ff0000', '#ffffff'] },
  PKR: { flag: '🇵🇰', name: 'Pakistani Rupee', colors: ['#115c33', '#ffffff'] },
  AED: { flag: '🇦🇪', name: 'UAE Dirham', colors: ['#ff0000', '#00732f', '#ffffff', '#000000'] },
  SAR: { flag: '🇸🇦', name: 'Saudi Riyal', colors: ['#14ad5f', '#ffffff'] },
  SGD: { flag: '🇸🇬', name: 'Singapore Dollar', colors: ['#ef4444', '#ffffff'] },
  HKD: { flag: '🇭🇰', name: 'Hong Kong Dollar', colors: ['#de2910', '#ffffff'] },
  MXN: { flag: '🇲🇽', name: 'Mexican Peso', colors: ['#006847', '#ffffff', '#ce1126'] },
  RUB: { flag: '🇷🇺', name: 'Russian Ruble', colors: ['#ffffff', '#0039a6', '#d52b1e'] },
  TRY: { flag: '🇹🇷', name: 'Turkish Lira', colors: ['#e30a17', '#ffffff'] },
  ZAR: { flag: '🇿🇦', name: 'South African Rand', colors: ['#007c59', '#ffb81c', '#000000', '#ffffff'] },
  KRW: { flag: '🇰🇷', name: 'South Korean Won', colors: ['#ffffff', '#cd2e3a', '#0047a0', '#000000'] },
  NZD: { flag: '🇳🇿', name: 'New Zealand Dollar', colors: ['#00247d', '#ffffff', '#cc142b'] },
  SEK: { flag: '🇸🇪', name: 'Swedish Krona', colors: ['#006aa7', '#fecc00'] },
  NOK: { flag: '🇳🇴', name: 'Norwegian Krone', colors: ['#ba0c2f', '#00205b', '#ffffff'] },
  DKK: { flag: '🇩🇰', name: 'Danish Krone', colors: ['#c60c30', '#ffffff'] },
  MYR: { flag: '🇲🇾', name: 'Malaysian Ringgit', colors: ['#000066', '#ffcc00', '#cc0000', '#ffffff'] },
  THB: { flag: '🇹🇭', name: 'Thai Baht', colors: ['#a51931', '#ffffff', '#2d2a4a'] },
  IDR: { flag: '🇮🇩', name: 'Indonesian Rupiah', colors: ['#ff0000', '#ffffff'] },
  PHP: { flag: '🇵🇭', name: 'Philippine Peso', colors: ['#0038a8', '#ce1126', '#ffffff', '#fcd116'] },
  ILS: { flag: '🇮🇱', name: 'Israeli New Shekel', colors: ['#0038b8', '#ffffff'] },
  ARS: { flag: '🇦🇷', name: 'Argentine Peso', colors: ['#74acdf', '#ffffff', '#f6b40e'] },
  CLP: { flag: '🇨🇱', name: 'Chilean Peso', colors: ['#0039a6', '#ffffff', '#d52b1e'] },
  COP: { flag: '🇨🇴', name: 'Colombian Peso', colors: ['#fcd116', '#0038a8', '#ce1126'] },
  EGP: { flag: '🇪🇬', name: 'Egyptian Pound', colors: ['#ce1126', '#ffffff', '#000000', '#c09307'] },
  VND: { flag: '🇻🇳', name: 'Vietnamese Dong', colors: ['#da251d', '#ffff00'] },
  KWD: { flag: '🇰🇼', name: 'Kuwaiti Dinar', colors: ['#007a3d', '#ffffff', '#ce1126', '#000000'] },
};
