import axios from "axios";
import { useEffect, useState } from "react";
import AttractionList from "./components/AttractionList";
import SearchForm from "./components/SearchForm";

function App() {
  const [searchKeyword, setSearchKeyword] = useState("");
  const [attractions, setAttractions] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isCurrentRequest = true;

    async function loadAttractions() {
      setIsLoading(true);
      const response = await axios
        .get("http://localhost:4001/trips", {
          params: { keywords: searchKeyword },
        })
        .catch(() => null);

      if (!isCurrentRequest) {
        return;
      }

      if (response === null) {
        setAttractions([]);
        setErrorMessage("ไม่สามารถโหลดข้อมูลสถานที่ท่องเที่ยวได้");
      } else {
        setAttractions(response.data.data);
        setErrorMessage("");
      }
      setIsLoading(false);
    }

    loadAttractions();

    return () => {
      isCurrentRequest = false;
    };
  }, [searchKeyword]);

  function addTagToSearch(tag) {
    const keywords = searchKeyword.trim().split(/\s+/).filter(Boolean);
    if (keywords.includes(tag)) {
      return;
    }

    const nextSearchKeyword =
      keywords.length === 0 ? tag : `${keywords.join(" ")} ${tag}`;
    setSearchKeyword(nextSearchKeyword);
  }

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-12">
      <h1 className="mb-12 text-center text-5xl font-bold text-blue-500">
        เที่ยวไหนดี
      </h1>
      <SearchForm
        searchKeyword={searchKeyword}
        onSearchKeywordChange={setSearchKeyword}
      />
      {isLoading ? (
        <p className="mt-16 text-center text-gray-500">กำลังค้นหา...</p>
      ) : errorMessage ? (
        <p className="mt-16 text-center text-red-500">{errorMessage}</p>
      ) : (
        <AttractionList
          attractions={attractions}
          onTagSelect={addTagToSearch}
        />
      )}
    </main>
  );
}

export default App;
