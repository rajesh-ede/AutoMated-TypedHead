/* eslint-disable react/prop-types */
import { useCallback, useEffect, useState } from "react";
import "./Style.css";
import SuggestionsList from "./SuggestionList";
import debounce from "lodash/debounce";
// import useCache from "../hooks/use-cache";

const Autocomplete = ({
  staticData,
  fetchSuggestions,
  placeholder = "",
  customloading = "Loading...",
  // caching = true,
  onSelect = () => {},
  onBlur = () => {},
  onFocus = () => {},
  onChange = () => {},
  customStyles = {},
  dataKey = "",
}) => {
  const [inputValue, setInputValue] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // const { setCache, getCache } = useCache("autocomplete", 3600);

  const handleInputChange = (event) => {
    const value = event.target.value;
    setInputValue(value);
    onChange(value);
  };

  const getSuggestions = async (query) => {
    setError(null);
    setLoading(true);
    try {
      let result;
      if (staticData) {
        result = staticData.filter((item) =>
          item.toLowerCase().includes(query.toLowerCase())
        );
      } else if (fetchSuggestions) {
        result = await fetchSuggestions(query);
      }
      // if (caching) setCache(query, result);
      setSuggestions(result);
    } catch (err) {
      setError("Failed to fetch suggestions");
      setSuggestions([]);
    } finally {
      setLoading(false);
    }
  };

  const getSuggestionsDebounced = useCallback(debounce(getSuggestions, 300), []);

  useEffect(() => {
    if (inputValue.length > 1) {
      getSuggestionsDebounced(inputValue);
    } else {
      setSuggestions([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputValue]);

 const handleSuggestionClick = (suggestion) => {
  const selected = dataKey ? suggestion[dataKey] : suggestion;
  setInputValue(selected);
  onSelect(suggestion);
  setSuggestions([]);
};


  return (
    <div className="container">
      <input
        type="text"
        value={inputValue}
        placeholder={placeholder}
        style={customStyles}
        onBlur={onBlur}
        onFocus={onFocus}
        onChange={handleInputChange}
      />

      {(suggestions.length > 0 || loading || error) && (
        <ul className="suggestions-list" role="listbox">
          {error && <div className="error">{error}</div>}
          {loading && <div className="loading">{customloading}</div>}
          <SuggestionsList
                dataKey={dataKey}
                highlight={inputValue}
                suggestions={suggestions}
                onSuggestionClick={handleSuggestionClick}
/>

        </ul>
      )}
    </div>
  );
};

export default Autocomplete;
