import styles from "./Logo.module.css";
import { Link } from "react-router";
import { useContext } from "react";
import { SearchContext } from "../../Contexts/SearchContext";
import { AudioLines } from "lucide-react";

export default function Logo() {
  const { setSongSuggestions } = useContext(SearchContext);
  return (
    <Link
      to="/home"
      className={styles.logo}
      onClick={() => setSongSuggestions([])}
    >
      <AudioLines
        size={28}
        strokeWidth={1.5}
        style={{
          cursor: "pointer",
          color: "#A855F7",
          filter: "drop-shadow(0 0 8px rgba(168,85,247,0.5))",
        }}
      />
      <h6>Music Explorer</h6>
    </Link>
  );
}
