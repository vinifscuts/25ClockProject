import { useRef, useState, useEffect } from "react";
import "./index.css";

function App() {
  const [breakLength, setBreakLength] = useState(5);
  const [sessionLength, setSessionLength] = useState(25);
  const [isRunning, setIsRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(25 * 60); // tiempo restante en segundos
  const [isSession, setIsSession] = useState(true); // true para sesión, false para break

  // Reference para guardar el ID del intervalo
  const intervalRef = useRef(null);
  const audioRef = useRef(null);
  // Sincronizar el tiempo en pantalla cuando cambias sessionLength o breakLength
  // PERO solo si el timer NO está corriendo
  useEffect(() => {
    if (!isRunning) {
      if (isSession) {
        setTimeLeft(sessionLength * 60);
      } else {
        setTimeLeft(breakLength * 60);
      }
    }
  }, [sessionLength, breakLength, isSession]);

  // Cambiar entre sesión y break cuando el contador llega a 0
  useEffect(() => {
    if (timeLeft !== 0) return;

    setIsSession((prevIsSession) => {
      const nextIsSession = !prevIsSession;
      setTimeLeft(nextIsSession ? sessionLength * 60 : breakLength * 60);
      audioRef.current.play();
      return nextIsSession;
    });
  }, [timeLeft, sessionLength, breakLength]);

  // Función para formatear tiempo
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes < 10 ? "0" : ""}${minutes}:${secs < 10 ? "0" : ""}${secs}`;
  };
  function updateTime() {
    setTimeLeft((prevTime) => {
      if (prevTime <= 1) {
        return 0;
      }
      return prevTime - 1;
    });
  }

  //Break and Session Length
  const SessionDecrement = () => {
    if (sessionLength > 1) {
      setSessionLength(sessionLength - 1);
    }
  };
  const SessionIncrement = () => {
    if (sessionLength < 60) {
      setSessionLength(sessionLength + 1);
    }
  };
  const BreakDecrement = () => {
    if (breakLength > 1) {
      setBreakLength(breakLength - 1);
    }
  };
  const BreakIncrement = () => {
    if (breakLength < 60) {
      setBreakLength(breakLength + 1);
    }
  };
  // Start and Stop Timer
  const StartStop = () => {
    if (!isRunning) {
      setIsRunning(true);
      intervalRef.current = setInterval(updateTime, 1000);
    } else {
      setIsRunning(false);
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };
  // Reset Timer
  const Reset = () => {
    setIsRunning(false);
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setSessionLength(25);
    setBreakLength(5);
    setTimeLeft(25 * 60);
    setIsSession(true);
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
  };
  return (
    <>
      <div id="container">
        <div id="title">
          <h1>25 + 5 Clock</h1>
        </div>
        <div id="content">
          <div id="session-label">
            <h2>Session Length</h2>
            <div id="session-btn">
              <button id="session-decrement" onClick={SessionDecrement}>
                -
              </button>
              <span id="session-length">{sessionLength}</span>
              <button id="session-increment" onClick={SessionIncrement}>
                +
              </button>
            </div>
          </div>
          <div id="break-label">
            <h2>Break Length</h2>
            <div id="break-btn">
              <button id="break-decrement" onClick={BreakDecrement}>
                -
              </button>
              <span id="break-length">{breakLength}</span>
              <button id="break-increment" onClick={BreakIncrement}>
                +
              </button>
            </div>
          </div>
        </div>
        <div id="timer">
          <h2 id="timer-label">{isSession ? "Session" : "Break"}</h2>
          <h2 id="time-left">{formatTime(timeLeft)}</h2>
        </div>
        <div id="timer-btn">
          <button id="start_stop" onClick={StartStop}>
            Start/Stop
          </button>
          <button id="reset" onClick={Reset}>
            Reset
          </button>
        </div>
        <audio
          id="beep"
          ref={audioRef}
          src="https://cdn.freecodecamp.org/testable-projects-fcc/audio/BeepSound.wav"
        ></audio>
      </div>
    </>
  );
}

export default App;
