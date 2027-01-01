import PropTypes from 'prop-types';
import search from '../assets/search.svg';
import arrow from '../assets/arrow.svg';

export function SearchCard({ onSearch, loading }) {
  function submit(event) {
    event.preventDefault();
    const field = event.currentTarget.elements.city;
    const query = field.value.trim();
    if (!query) return field.focus();
    if (!loading) onSearch(query);
  }

  return (
    <form role="search" onSubmit={submit}>
      <img src={search} alt="" />
      <input type="search" aria-label="Search for a city" name="city"
        placeholder="Search for a city" required readOnly={loading} />
      <button type="submit" aria-label="Search" disabled={loading}>
        <span>Search</span><img src={arrow} alt="" />
      </button>
    </form>
  );
}

SearchCard.propTypes = {
  onSearch: PropTypes.func.isRequired,
  loading: PropTypes.bool.isRequired,
};
