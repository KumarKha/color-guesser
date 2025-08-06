import React, { useEffect, useState } from "react";
import { Color } from "../utils/ColorUtils";
import { ColorBox } from "../components/colorBox";
import "../styles/ColorMatch.css";

export const ColorMatch = () => {
  const [baseColor, setBaseColor] = useState(new Color());
  const [colorList, setColorList] = useState(baseColor.createColorOptions());
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [isGameVisable, setGameVisable] = useState(true);

  useEffect(() => {
    let newList = baseColor.createColorOptions();
    setColorList(newList);
  }, [baseColor]);

  const startNewRound = () => {
    const newBase = new Color();
    setBaseColor(newBase);
  };

  const startNewGame = () => {
    const newBase = new Color();
    setBaseColor(newBase);
    setLives(3);
    setScore(0);
    setGameVisable(true);
  };

  const handleCheck = (color) => {
    if (color.activeColor) {
      setScore((score) => score + 1);
      startNewRound();
    } else {
      setLives((lives) => {
        const currentLives = lives - 1;
        if (currentLives === 0) {
          setGameVisable(false);
        } else {
          startNewRound();
        }
        return currentLives;
      });
    }
    startNewRound();
  };
  return (
    <div className="gameContainer">
      <div className="topBarWrapper">
        <h2 className="gameTitle">Color Match</h2>
        <div className="stats">
          <h4>
            Score: <span className="scoreDisplay">{score}</span>
          </h4>
          <h4>
            Lives: <span className="scoreDisplay">{lives}</span>
          </h4>
        </div>
      </div>
      <div className="gameContent" hidden={!isGameVisable}>
        <div className="colorWrapper">
          <ColorBox color={baseColor}></ColorBox>
        </div>
        <div className="buttonWrapper">
          {colorList.map((color, idx) => (
            <button key={idx} onClick={() => handleCheck(color)}>
              <p>
                <strong>R:</strong> {color.r} | <strong>G:</strong> {color.g} |{" "}
                <strong>B:</strong> {color.b}
              </p>
            </button>
          ))}
        </div>
      </div>
      <div className="gameReset" hidden={isGameVisable}>
        <h2 className="gameoverText">Game Over</h2>
        <button onClick={() => startNewGame()}>Play Again</button>
      </div>
    </div>
  );
};
