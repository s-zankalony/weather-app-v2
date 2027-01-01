import { useState } from 'react';
import axios from 'axios';
import { SearchCard } from './SearchCard';
import { GetWeatherIcon } from './GetWeatherIcon';
import pin from '../assets/pin.svg';
import scene from '../assets/scene.svg';

const api = axios.create({ baseURL: '/api/v1/weather' });
const regions = Intl.DisplayNames && new Intl.DisplayNames('en', { type: 'region' });

function locationName({ name, sys }) {
  const code = sys?.country;
  const country = regions && /^[A-Z]{2}$/.test(code) ? regions.of(code) : code;
  return [name, country].filter(Boolean).join(', ');
}

export default function WeatherCard() {
  const [{ status, data, query }, setResult] = useState({ status: 'empty' });
  const loading = status === 'loading';
  const condition = data?.weather[0];
  const cairo = data?.sys?.country === 'EG' && data.name === 'Cairo';

  async function search(city) {
    setResult({ status: 'loading' });
    try {
      const { data } = await api.get('/?' + new URLSearchParams({ city }));
      if (!data?.name || !Number.isFinite(data.main?.temp) || !data.weather?.[0]?.description) {
        setResult({ status: 'error', query: city });
        return;
      }
      setResult({ status: 'success', data });
    } catch (error) {
      setResult({ status: error.response?.status === 404 ? 'missing' : 'error', query: city });
    }
  }

  return (
    <>
      <SearchCard onSearch={search} loading={loading} />
      <img className={condition?.icon?.endsWith('n') ? 'art night' : 'art'}
        src={cairo ? scene : scene + '#generic'} alt="" />
      <article role="status" aria-atomic="true">
        {status === 'empty' && <h2>How’s the weather?</h2>}
        {loading && <h2>Checking the weather…</h2>}
        {status === 'missing' && <>
          <h2>City not found</h2>
          <p>Check the spelling or try another city.</p>
        </>}
        {status === 'error' && <>
          <h2>Weather unavailable</h2>
          <button onClick={() => search(query)}>Retry</button>
        </>}
        {data && <>
          <h2 className="city"><img src={pin} alt="" />{locationName(data)}</h2>
          <div className="temp">{Math.round(data.main.temp)}<sup>°C</sup></div>
          <div className="condition">
            <GetWeatherIcon id={condition.icon} />
            <span>{condition.description}</span>
          </div>
        </>}
      </article>
    </>
  );
}
