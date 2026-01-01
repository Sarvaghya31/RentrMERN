import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input, Button } from "./index.js";

const ContractorSearchBar = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (!query.trim()) return;
    navigate(`/contractor/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <div className="flex gap-3 mb-6">
      <Input
        type="text"
        placeholder="Search work orders..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="flex-1"
      />
      <Button onClick={handleSearch}>Search</Button>
    </div>
  );
};

export default ContractorSearchBar;
