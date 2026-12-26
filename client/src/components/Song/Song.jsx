import styles from "./Song.module.css";
import { useContext } from "react";
import propTypes from "prop-types";
import Button from "../Button/Button";
import toast from "react-hot-toast";
import UserContext from "../../Contexts/UserContext";
import { CirclePlay, SquarePlus, TrashBin } from "@gravity-ui/icons";
import PlaylistMenu from "../PlaylistMenu/PlaylistMenu";
import { removeBtn } from "../../Contexts/RemoveContext";
import { removeSongFromPlaylist } from "../../utils/playlist";
// import { generateImagePlaylist } from "../../services/OpenAI_service";

function Song({
  song,
  onRemoveSong,
  index,
  onPlay,
  menuPlaylistsOpen,
  setMenuPlaylistsOpen,
  onTogglePlaylistMenu,
}) {
  const remove = useContext(removeBtn);
  const { user } = useContext(UserContext);
  const playlists = user?.playlists || [];
  const canPlay = Boolean(song.videoId);
  // console.log(playlists);
  // console.log("song details: ", song);
  function handleClickMenu() {
    onTogglePlaylistMenu();
  }
  function formatTime(milliseconds) {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }
  async function handleRemoveSongFromPlaylist(videoId, targetPlaylistId) {
    try {
      if (!user?._id || !targetPlaylistId) {
        toast.error("Unable to remove this song from the playlist.");
        return;
      }

      await removeSongFromPlaylist(videoId, user, targetPlaylistId);
      onRemoveSong?.(song, videoId);
      toast.success("Song removed from playlist");
    } catch (error) {
      console.error("Error removing song from playlist:", error);
      toast.error("Failed to remove song from playlist");
    }
  }

  return (
    <div>
      <div className={styles.songContainerBox}>
        {/* Pointer shortcut; keyboard users get the title button */}
        <span
          className={`${styles.trackNumber} ${canPlay ? styles.playable : ""}`}
          onClick={canPlay ? onPlay : undefined}
          aria-hidden="true"
        >
          <span className={styles.number}>{index + 1}</span>
          <CirclePlay className={styles.playIcon} />
        </span>

        <button
          type="button"
          className={styles.imageContainer}
          onClick={onPlay}
          disabled={!canPlay}
          aria-label={`Play ${song.title}${song.artists ? ` by ${song.artists}` : ""}`}
        >
          <img
            src={`https://img.youtube.com/vi/${song.videoId}/hqdefault.jpg`}
            className={styles.thumbnail}
            loading="lazy"
            alt=""
          />
          <div className={styles.songInfo}>
            <span className={styles.songTitle}>{song.title}</span>

            <span className={styles.songArtists}>{song.artists}</span>
          </div>
        </button>

        <div className={styles.album} title={song.album || undefined}>
          {song.album || "—"}
        </div>
        <div className={styles.duration}>
          {formatTime(song.duration) || "—"}
        </div>
        {/* One cell, so the menu opens next to its button */}
        <div className={styles.actions}>
          <Button
            type="options-btn"
            onClick={() =>
              remove
                ? handleRemoveSongFromPlaylist(song.videoId, remove.playlistId)
                : handleClickMenu()
            }
            aria-label={
              remove ? "Remove song from playlist" : "Add song to playlist"
            }
            aria-expanded={!remove && menuPlaylistsOpen}
          >
            {remove ? (
              <TrashBin className="action-icon" />
            ) : (
              <SquarePlus className="action-icon" />
            )}
          </Button>

          <PlaylistMenu
            menuPlaylistsOpen={menuPlaylistsOpen}
            setMenuPlaylistsOpen={setMenuPlaylistsOpen}
            playlists={playlists}
            song={song}
          />
        </div>
      </div>
    </div>
  );
}

Song.propTypes = {
  song: propTypes.shape({
    id: propTypes.string,
    query: propTypes.string,
    title: propTypes.string,
    videoId: propTypes.string,
    artists: propTypes.string,
    album: propTypes.string,
    duration: propTypes.shape({
      minutes: propTypes.number,
      seconds: propTypes.number,
    }),
  }),

  onRemoveSong: propTypes.func,
  index: propTypes.number,
  onPlay: propTypes.func,
  menuPlaylistsOpen: propTypes.bool,
  setMenuPlaylistsOpen: propTypes.func,
  onTogglePlaylistMenu: propTypes.func,
};

export default Song;
