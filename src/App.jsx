import "./App.css";
import Autocomplete from "./Components/AutoComplete";
import useFetchdata from "./hooks/useFetchdata";

function App() {
  // const staticData = [
  //   "apple",
  //   "banana",
  //   "berrl",
  //   "orange",
  //   "grape",
  //   "mango",
  //   "melon",
  //   "berry",
  //   "peach",
  //   "cherry",
  //   "plum",
  // ];

 const {fetchSuggestions} = useFetchdata();

  return (
    <div>
      <h1>Autocomplete / Typeahead</h1>

      <Autocomplete
        placeholder={"Enter Recipe"}
        // staticData={staticData}
        fetchSuggestions={fetchSuggestions}
        dataKey={"name"}
        customLoading={<>Loading Recipes..</>}
        onSelect={(res) => console.log(res)}
        caching={true}
        onChange={(input) => {}}
        onBlur={(e) => {}}
        onFocus={(e) => {}}
        customStyles={{}}
      />
    </div>
  );
}

export default App;