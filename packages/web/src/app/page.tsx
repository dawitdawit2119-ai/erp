import { today, etDateToString } from '@agricoop/shared/calendar';

export default function Home() {
  const etToday = today();
  const dateStr = etDateToString(etToday, 'am');
  const dateStrEn = etDateToString(etToday, 'en');

  return (
    <main style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
      <h1>AgriCoop ERP</h1>
      <p>Offline-first ERP for Ethiopian Agricultural Cooperatives</p>
      <div style={{ marginTop: '1rem', padding: '1rem', background: '#f5f5f5', borderRadius: '8px' }}>
        <p><strong>Today (ET):</strong> {dateStrEn}</p>
        <p><strong>ዛሬ:</strong> {dateStr}</p>
      </div>
    </main>
  );
}
