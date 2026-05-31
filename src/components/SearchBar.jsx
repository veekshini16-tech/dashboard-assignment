import { useDispatch } from "react-redux";
import { setSearchTerm } from "../redux/dashboardSlice";

const SearchBar = () => {
  const dispatch = useDispatch();

  return (
    <div className="search-wrapper">
      <input
        type="text"
        className="search-input"
        placeholder="Search anything..."
        onChange={(e) =>
          dispatch(
            setSearchTerm(
              e.target.value
            )
          )
        }
      />
    </div>
  );
};

export default SearchBar;