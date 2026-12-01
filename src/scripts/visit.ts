import { openStatus } from './status';
import { copyButtons } from './copy';
import { menu, headerHide, fitText } from './ui';

type Standalone = { hours: { days: number[]; open: string; close: string }[]; t: Record<string, string> };

const standalone = () => {
  const raw = document.getElementById('visit-data');
  if (!raw || document.getElementById('page-data')) return;
  const data: Standalone = JSON.parse(raw.textContent!);
  openStatus(data.hours, data.t);
  copyButtons();
  menu();
  headerHide();
  fitText();
};

standalone();
