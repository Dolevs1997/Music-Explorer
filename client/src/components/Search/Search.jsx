import styles from "./Search.module.css";
import { useNavigate, useParams } from "react-router";
import countryList from "react-select-country-list";
import { useState, useEffect, useRef, useContext } from "react";
import { SearchContext } from "../../Contexts/SearchContext";
import { CurrentLocationContext } from "../../Contexts/CurrentLocationContext";
import { toast } from "react-hot-toast";
import { getSongSuggestions } from "../../services/OpenAI_service";
import Voice from "../Voice/Voice";
import Record from "../Record/Record";
import Global from "../Global/Global";
import { ArrowRight } from "lucide-react";

export default function Search() {
  const { setSongSuggestions } = useContext(SearchContext);
  const { currentLocation, setCurrentLocation } = useContext(
    CurrentLocationContext,
  );
  // Opening /global/categories/:country directly makes that country active
  const { country } = useParams();
  useEffect(() => {
    const name = country && countryList().getLabel(country);
    if (name) setCurrentLocation(name);
  }, [country, setCurrentLocation]);
  const navigate = useNavigate();
  const menuRef = useRef(null);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const content = searchQuery.trim();
    if (!content) return;

    setIsLoading(true);
    const payload = {
      content,
      role: "user",
      country: currentLocation,
    };
    try {
      const response = await getSongSuggestions(payload);
      // // const uniqueSongs = deduplicateSongs(response);
      // const recommendations = await fetchSongsYT(
      //   response,
      //   user.country?.shortName || "US",
      // );
      // console.log("recommendations: ", recommendations);
      setSongSuggestions(response);
      setSearchQuery("");
      if (response.length === 0) {
        alert("No song suggestions found. Please try again.");
      } else {
        navigate("/home/songSuggestions");
      }
    } catch (err) {
      console.error("error fetching song suggestions: ", err);
      toast.error("Error getting song suggestions...");
    } finally {
      setIsLoading(false);
    }
  }

  function handleChange(e) {
    setSearchQuery(e.target.value);
  }

  // Close menu when clicking outside
  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMobileMenuOpen(false);
      }
    };

    if (mobileMenuOpen) {
      document.addEventListener("click", handleClickOutside);
      return () => document.removeEventListener("click", handleClickOutside);
    }
  }, [mobileMenuOpen]);

  return (
    <div className={styles.searchContainer}>
      {/* Text Search */}
      <form className={styles.searchBar} onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Describe your tracks"
          value={searchQuery}
          onChange={handleChange}
        />
        <button
          className={styles.submitFormButton}
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? "Searching..." : <ArrowRight />}
        </button>
      </form>
      <div className="search-tools">
        <Voice />
        <Record />
        <Global />
        {/* Explore Global */}
      </div>
    </div>
  );
}
