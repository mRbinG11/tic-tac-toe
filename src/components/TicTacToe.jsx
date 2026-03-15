import { useEffect, useState } from "react";
import "./TicTacToe.css";

export const TicTacToe = () => {
  const winningConds = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  const [gameOn, setGameOn] = useState(true);
  const [gameResult, setGameResult] = useState("");
  const [xWins, setXWins] = useState(0);
  const [draws, setDraws] = useState(0);
  const [oWins, setOWins] = useState(0);
  const [turn, setTurn] = useState("X");
  const [turnCounter, setTurnCounter] = useState(0);
  const [values, setValues] = useState([
    { id: 1, value: "", win: false },
    { id: 2, value: "", win: false },
    { id: 3, value: "", win: false },
    { id: 4, value: "", win: false },
    { id: 5, value: "", win: false },
    { id: 6, value: "", win: false },
    { id: 7, value: "", win: false },
    { id: 8, value: "", win: false },
    { id: 9, value: "", win: false },
  ]);

  const handleClick = (id, value) => {
    const newValues = values.map((obj) => {
      if (id === obj.id) return { ...obj, value: value };
      return obj;
    });
    setValues(newValues);
    switch (value) {
      case "X":
        setTurn("O");
        break;
      case "O":
        setTurn("X");
        break;
    }
    setTurnCounter((prev) => prev + 1);
  };

  const restartRound = () => {
    setGameOn(true);
    setGameResult("");
    setTurn("X");
    setTurnCounter(0);
    setValues([
      { id: 1, value: "", win: false },
      { id: 2, value: "", win: false },
      { id: 3, value: "", win: false },
      { id: 4, value: "", win: false },
      { id: 5, value: "", win: false },
      { id: 6, value: "", win: false },
      { id: 7, value: "", win: false },
      { id: 8, value: "", win: false },
      { id: 9, value: "", win: false },
    ]);
  };

  const resetAll = () => {
    setXWins(0);
    setDraws(0);
    setOWins(0);
    restartRound();
  };

  useEffect(() => {
    if (turnCounter > 4) {
      let winner = "",
        winnerIndexes = [];

      for (const cond of winningConds) {
        if (
          values[cond[0]].value !== "" &&
          values[cond[0]].value === values[cond[1]].value &&
          values[cond[1]].value === values[cond[2]].value
        ) {
          winner = values[cond[0]].value;
          winnerIndexes = [...cond];
          break;
        }
      }

      if (winner && winnerIndexes.length) {
        const newValues = values.map((obj, index) => {
          if (winnerIndexes.includes(index)) return { ...obj, win: true };
          return obj;
        });
        setGameResult("Winner: " + winner);
        switch (winner) {
          case "X":
            setXWins((prev) => prev + 1);
            break;
          case "O":
            setOWins((prev) => prev + 1);
            break;
        }
        setValues(newValues);
        setGameOn(false);
      } else if (turnCounter === 9) {
        setGameResult("Game Drawn!");
        setDraws((prev) => prev + 1);
        setGameOn(false);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [turnCounter]);

  return (
    <div className="card">
      <h1>Tic-Tac-Toe</h1>
      <div className="results-info">
        <h3>X: {xWins}</h3>
        <h3>Draws: {draws}</h3>
        <h3>O: {oWins}</h3>
      </div>
      {gameOn ? <h2>Turn: {turn}</h2> : <h2>{gameResult}</h2>}
      <div className="btns-div">
        {values.map((obj) => {
          return (
            <button
              key={obj.id}
              className={obj.win ? `btns win` : `btns`}
              onClick={() => handleClick(obj.id, turn)}
              disabled={!gameOn}
            >
              {obj.value}
            </button>
          );
        })}
      </div>
      <div className="reset-div">
        <button onClick={restartRound} disabled={!turnCounter}>
          {gameOn ? `Restart Round` : `Play Again`}
        </button>
        <button
          onClick={resetAll}
          disabled={!xWins && !draws && !oWins && !turnCounter}
        >
          Reset All
        </button>
      </div>
    </div>
  );
};
