import { useState } from "react";
import "./App.css";

type Choice = "rock" | "paper" | "scissors";
type Result = "Win" | "Loss" | "Tie";

function App() {
  const choices: Choice[] = ["rock", "paper", "scissors"];

  const imageUrls: Record<Choice, string> = {
    rock: "https://yotebook.com/img/RpsLab/rock.png",
    paper: "https://yotebook.com/img/RpsLab/paper.png",
    scissors: "https://yotebook.com/img/RpsLab/scissors.png",
  };

  const [userChoice, setUserChoice] = useState<Choice | null>(null);
  const [computerChoice, setComputerChoice] = useState<Choice | null>(null);
  const [result, setResult] = useState<Result | null>(null);

  const [wins, setWins] = useState(0);
  const [losses, setLosses] = useState(0);
  const [total, setTotal] = useState(0);

  function play(choice: Choice) {
    const randomIndex = Math.floor(Math.random() * choices.length);
    const computer = choices[randomIndex];

    setUserChoice(choice);
    setComputerChoice(computer);
    setTotal((total) => total + 1);

    if (choice === computer) {
      setResult("Tie");
    } else if (
      (choice === "rock" && computer === "scissors") ||
      (choice === "paper" && computer === "rock") ||
      (choice === "scissors" && computer === "paper")
    ) {
      setResult("Win");
      setWins((wins) => wins + 1);
    } else {
      setResult("Loss");
      setLosses((losses) => losses + 1);
    }
  }

  const winPercent = total === 0 ? 0 : (wins / total) * 100;

  return (
    <div>
      <h1>Rock Paper Scissors</h1>
      <p>Choose rock, paper, or scissors:</p>

      <button onClick={() => play("rock")}>Rock</button>
      <button onClick={() => play("paper")}>Paper</button>
      <button onClick={() => play("scissors")}>Scissors</button>

      {userChoice && computerChoice && result && (
        <div className="game-result">
          <div className="player">
            <h3>You</h3>
            <img
              src={imageUrls[userChoice]}
              alt={userChoice}
              width="200"
            />
            <p>You chose: {userChoice}</p>
          </div>

          <h2 className="result">{result}</h2>

          <div className="player">
            <h3>Computer</h3>
            <img
              src={imageUrls[computerChoice]}
              alt={computerChoice}
              width="200"
            />
            <p>Computer chose: {computerChoice}</p>
          </div>
        </div>
      )}

      <div>
        <h2>Score</h2>
        <p>Wins: {wins}</p>
        <p>Losses: {losses}</p>
        <p>Total: {total}</p>
        <p>Win %: {winPercent.toFixed(1)}%</p>
      </div>
    </div>
  );
}

export default App;