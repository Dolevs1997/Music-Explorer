import { useLocation, useNavigate } from "react-router";
import { Globe } from "lucide-react";

function Global() {
  const navigate = useNavigate();
  const isOnMap = useLocation().pathname === "/global";
  const handleMapClick = () => navigate(isOnMap ? "/home" : "/global");
  return (
    <button onClick={handleMapClick}>
      <div className="search-tool">
        <Globe
          size={28}
          strokeWidth={1.5}
          style={{
            cursor: "pointer",
            color: "#A855F7",
            filter: "drop-shadow(0 0 8px rgba(168,85,247,0.5))",
          }}
        />
        {isOnMap ? "Close map" : "Pick on Map"}
      </div>
    </button>
  );
}

export default Global;
