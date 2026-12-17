import type { Portfolio } from '@/data/schema';
import { BrowserRouter } from 'react-router-dom';
import { AppProviders } from './AppProviders';
import { AppRouter } from './router';

export function App({ content }: { content?: Portfolio }) {
  return (
    <BrowserRouter>
      <AppProviders>
        <AppRouter content={content} />
      </AppProviders>
    </BrowserRouter>
  );
}
