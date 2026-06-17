import { useCallback, useState } from "react";
import { CompetitionDisplay } from "./components/CompetitionDisplay";
import { JudgeSelectionPage } from "./components/judge/JudgeSelectionPage";
import { LandingPage } from "./components/LandingPage";
import { CompetitionResultsScreen } from "./components/results/CompetitionResultsScreen";
import { LeaderboardScreen } from "./components/results/LeaderboardScreen";
import {
  buildDisplayData,
  type CompetitionDisplayData,
  type CompetitionSession,
} from "./data/competitionSession";
import {
  buildCompetitionResult,
  sortLeaderboard,
  type CompetitionResult,
  type CompletionStatus,
} from "./data/competitionResults";

type Screen = "landing" | "judge" | "competition" | "results" | "leaderboard";

export default function App() {
  const [screen, setScreen] = useState<Screen>("landing");
  const [displayData, setDisplayData] = useState<CompetitionDisplayData | null>(
    null,
  );
  const [currentSession, setCurrentSession] = useState<CompetitionSession | null>(
    null,
  );
  const [currentResult, setCurrentResult] = useState<CompetitionResult | null>(
    null,
  );
  const [leaderboard, setLeaderboard] = useState<CompetitionResult[]>([]);

  const handleLandingStart = () => {
    setScreen("judge");
  };

  const handleStartCompetition = (session: CompetitionSession) => {
    setCurrentSession(session);
    setDisplayData(buildDisplayData(session));
    setScreen("competition");
  };

  const handleCompetitionComplete = useCallback(
    (finalReps: number, status: CompletionStatus) => {
      if (!currentSession || !displayData) return;

      const result = buildCompetitionResult(
        currentSession.athlete,
        currentSession.event,
        displayData.platform,
        finalReps,
        displayData.remainingTime,
        status,
      );

      setCurrentResult(result);
      setLeaderboard((prev) => sortLeaderboard([...prev, result]));
      setScreen("results");
    },
    [currentSession, displayData],
  );

  const handleNextAthlete = () => {
    setDisplayData(null);
    setCurrentSession(null);
    setCurrentResult(null);
    setScreen("judge");
  };

  const handleViewLeaderboard = () => {
    setScreen("leaderboard");
  };

  const handleBackToResults = () => {
    setScreen("results");
  };

  if (screen === "leaderboard") {
    return (
      <LeaderboardScreen
        results={leaderboard}
        onBack={handleBackToResults}
        onNextAthlete={handleNextAthlete}
      />
    );
  }

  if (screen === "results" && currentResult) {
    return (
      <CompetitionResultsScreen
        result={currentResult}
        onNextAthlete={handleNextAthlete}
        onViewLeaderboard={handleViewLeaderboard}
      />
    );
  }

  if (screen === "competition" && displayData) {
    return (
      <CompetitionDisplay
        data={displayData}
        onComplete={handleCompetitionComplete}
      />
    );
  }

  if (screen === "judge") {
    return <JudgeSelectionPage onStartCompetition={handleStartCompetition} />;
  }

  return <LandingPage onStart={handleLandingStart} />;
}
