import { selectedCityStore } from '@/entities/city';
import { describeWeather, useForecast, weatherMood } from '@/entities/weather';
import { CitySearch, RecentCities } from '@/features/city-search';
import { LocateMeButton } from '@/features/locate-me';
import { useT } from '@/shared/i18n';
import { ErrorState, Skeleton, useBackdropMood } from '@/shared/ui';
import { DailyForecast } from '@/widgets/daily-forecast';
import { HourlyForecast } from '@/widgets/hourly-forecast';
import { WeatherDetails } from '@/widgets/weather-details';
import { WeatherHero } from '@/widgets/weather-hero';

import s from './WeatherPage.module.scss';

export function WeatherPage() {
  const t = useT();
  const city = selectedCityStore.use();
  const { data: forecast, isError, refetch } = useForecast(city.lat, city.lon);
  useBackdropMood(forecast && weatherMood(describeWeather(forecast.current.code).sky, forecast.current.isDay));

  return (
    <div className={s.page}>
      <title>{`${city.name} · Glasscast`}</title>
      <div className={s.toolbar}>
        <CitySearch />
        <LocateMeButton />
        <RecentCities />
      </div>

      {isError && <ErrorState title={t('common.error')} retryLabel={t('common.retry')} onRetry={() => refetch()} />}

      {forecast ? (
        <div className={s.grid}>
          <div className={s.hero}>
            <WeatherHero city={city} forecast={forecast} />
          </div>
          <div className={s.details}>
            <WeatherDetails forecast={forecast} />
          </div>
          <div className={s.hourly}>
            <HourlyForecast hourly={forecast.hourly} />
          </div>
          <div className={s.daily}>
            <DailyForecast daily={forecast.daily} current={forecast.current.temperature} />
          </div>
        </div>
      ) : (
        !isError && (
          <div className={s.grid} aria-busy>
            <Skeleton height='22rem' style={{ gridArea: 'hero' }} />
            <Skeleton height='22rem' style={{ gridArea: 'details' }} />
            <Skeleton height='12rem' style={{ gridArea: 'hourly' }} />
          </div>
        )
      )}
    </div>
  );
}
