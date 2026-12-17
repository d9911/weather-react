import { useState } from 'react';

import { selectCity } from '@/entities/city';
import { useT } from '@/shared/i18n';
import { Button } from '@/shared/ui';

import s from './LocateMeButton.module.scss';

/** Geolocation gives up after this long, ms. */
const LOCATE_TIMEOUT_MS = 10_000;
/** A cached position younger than this is good enough, ms. */
const POSITION_MAX_AGE_MS = 10 * 60_000;
/** Open-Meteo city ids are positive, so this never clashes with a real city. */
const MY_LOCATION_ID = -1;

type Status = 'idle' | 'busy' | 'denied';

export function LocateMeButton() {
  const t = useT();
  const [status, setStatus] = useState<Status>('idle');
  if (!('geolocation' in navigator)) return null;

  const locate = () => {
    setStatus('busy');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setStatus('idle');
        selectCity({
          id: MY_LOCATION_ID,
          name: t('locate.current'),
          region: '',
          country: '',
          lat: coords.latitude,
          lon: coords.longitude,
        });
      },
      () => setStatus('denied'),
      { timeout: LOCATE_TIMEOUT_MS, maximumAge: POSITION_MAX_AGE_MS },
    );
  };

  return (
    <>
      <Button icon='locate' aria-label={t('locate.button')} title={t('locate.button')} disabled={status === 'busy'} onClick={locate} />
      {status === 'denied' && (
        <span role='alert' className={s.error}>
          {t('locate.denied')}
        </span>
      )}
    </>
  );
}
