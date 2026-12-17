import { useState } from 'react';
import { selectCity } from '@/entities/city';
import { useT } from '@/shared/i18n';
import { Button } from '@/shared/ui';

/** Geolocation gives up after this long, ms. */
const LOCATE_TIMEOUT_MS = 10_000;
/** Id for "my location": Open-Meteo city ids are positive, so it never clashes. */
const MY_LOCATION_ID = -1;

export function LocateMeButton() {
  const t = useT();
  const [busy, setBusy] = useState(false);
  if (!('geolocation' in navigator)) return null;

  const locate = () => {
    setBusy(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setBusy(false);
        selectCity({ id: MY_LOCATION_ID, name: t('locate.current'), region: '', country: '', lat: coords.latitude, lon: coords.longitude });
      },
      () => {
        setBusy(false);
        alert(t('locate.denied'));
      },
      { timeout: LOCATE_TIMEOUT_MS, maximumAge: 10 * 60_000 },
    );
  };

  return <Button icon="locate" aria-label={t('locate.button')} title={t('locate.button')} disabled={busy} onClick={locate} />;
}
