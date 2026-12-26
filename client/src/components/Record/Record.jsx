import styles from "./Record.module.css";
import { useState, useEffect, useCallback, useContext } from "react";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router";
import { Spinner } from "../../components/ui/spinner";
import { SearchContext } from "../../Contexts/SearchContext";
import {
  handleStartRecording,
  handleCancelRecording,
  handleStopRecording,
} from "../../utils/recording";
import { AudioLines } from "lucide-react";
function Record() {
  const [secondsLeft, setSecondsLeft] = useState(10);
  const [proccessRecording, setProccessRecording] = useState(false);
  const [resultRecord, setResultRecord] = useState(null);
  const navigate = useNavigate();
  const {
    isRecording,
    setIsRecording,
    setIsVoiceSearch,
    setSongSuggestions,
  } = useContext(SearchContext);
  useEffect(() => {
    setSecondsLeft(10);
  }, []);
  useEffect(() => {
    if (!resultRecord) return;
    if (resultRecord?.error) {
      toast.error("Voice record failed! Please try again.");
    } else {
      toast.success("Voice record successful! Redirecting to home...");
      navigate("/home");
    }
    // Handle each result once: navigate changes on every page change, which
    // would otherwise run this again and pull the user back to /home
    setResultRecord(null);
  }, [resultRecord, navigate]);

  const stopRecordingAndReset = useCallback(async () => {
    setIsRecording(false);
    handleStopRecording(
      setSongSuggestions,
      setProccessRecording,
      setResultRecord,
    );
    setIsVoiceSearch(false);
  }, [setIsRecording, setIsVoiceSearch, setSongSuggestions]);

  useEffect(() => {
    if (!isRecording) {
      setSecondsLeft(10);
      return;
    }

    setSecondsLeft(10);

    const countdownInterval = window.setInterval(() => {
      setSecondsLeft((prevSeconds) => {
        if (prevSeconds <= 1) {
          window.clearInterval(countdownInterval);
          stopRecordingAndReset();
          return 0;
        }

        return prevSeconds - 1;
      });
    }, 1000);

    return () => window.clearInterval(countdownInterval);
  }, [isRecording, stopRecordingAndReset]);

  const handleRecordClick = async () => {
    if (proccessRecording) {
      if (isRecording) stopRecordingAndReset();
      return;
    }

    setProccessRecording(true);
    try {
      await handleStartRecording();
    } catch (error) {
      console.error("Could not start recording:", error);
      setProccessRecording(false);
      toast.error(
        "No microphone access. Allow the microphone in your browser and try again.",
      );
      return;
    }
    setSecondsLeft(10);
    setIsRecording(true);
  };

  const handleCancel = () => {
    handleCancelRecording();
    setIsRecording(false);
    setProccessRecording(false);
  };

  return (
    <div className={styles.recordContainer}>
      <button className={styles.recordingButton} onClick={handleRecordClick}>
        <div className="search-tool">
          <AudioLines
            size={28}
            strokeWidth={1.5}
            style={{
              cursor: "pointer",
              color: "#A855F7",
              filter: "drop-shadow(0 0 8px rgba(168,85,247,0.5))",
            }}
          />
          {isRecording ? "Stop and identify" : "Identify Song"}
        </div>
      </button>
      {(isRecording || proccessRecording) && (
        <div className={styles.status}>
          <Spinner />
          {isRecording
            ? `Please wait ${secondsLeft} seconds...`
            : "Processing..."}
          {isRecording && (
            <button type="button" className="clear-btn" onClick={handleCancel}>
              Cancel
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default Record;
