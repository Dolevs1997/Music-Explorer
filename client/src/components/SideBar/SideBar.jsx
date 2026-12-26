import styles from "./SideBar.module.css";
import { History, House, Library } from "lucide-react";
import { useContext } from "react";

import { Link, NavLink } from "react-router";
import { CurrentLocationContext } from "../../Contexts/CurrentLocationContext";
function SideBar() {
  const { currentLocation } = useContext(CurrentLocationContext);
  return (
    <>
      <nav className={styles.sideBar} aria-label="Main navigation">
        <Link
          to="/global"
          className={styles.country}
          aria-label={`Exploring ${currentLocation}. Change country`}
        >
          {currentLocation}
        </Link>
        <NavLink
          to="/home"
          className={({ isActive }) =>
            `${styles.navItem}${isActive ? ` ${styles.active}` : ""}`
          }
        >
          <House size={22} strokeWidth={1.5} aria-hidden="true" />
          <span>Home</span>
        </NavLink>
        <NavLink
          to="/myplaylists"
          className={({ isActive }) =>
            `${styles.navItem}${isActive ? ` ${styles.active}` : ""}`
          }
        >
          <Library size={22} strokeWidth={1.5} aria-hidden="true" />
          <span>Library</span>
        </NavLink>
        <NavLink
          to="/recentsongs"
          className={({ isActive }) =>
            `${styles.navItem}${isActive ? ` ${styles.active}` : ""}`
          }
        >
          <History size={22} strokeWidth={1.5} aria-hidden="true" />
          <span>Recent Listening</span>
        </NavLink>
      </nav>
    </>
  );
}

export default SideBar;
