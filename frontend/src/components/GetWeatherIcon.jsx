import PropTypes from 'prop-types';
import { icons } from './icons';

export function GetWeatherIcon({ id }) {
  const src = Object.hasOwn(icons, id) ? icons[id] : null;
  return src ? <img src={src} alt="" /> : null;
}

GetWeatherIcon.propTypes = { id: PropTypes.string };
