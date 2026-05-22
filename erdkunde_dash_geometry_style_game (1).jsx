// ERDKUNDE DASH - VERCEL READY (VITE + REACT)

// =====================
// package.json
// =====================
{
  "name": "erdkunde-dash",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "vite": "^5.4.0"
  }
}

// =====================
// index.html
// =====================
<!DOCTYPE html>
<html lang="de">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Erdkunde Dash</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/main.jsx"></script>
  </body>
</html>

// =====================
// main.jsx
// =====================
import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App.jsx"

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

// =====================
// App.jsx
// =====================
import { useEffect, useRef, useState } from "react"

export default function App() {
  const canvasRef = useRef(null)
  const [started, setStarted] = useState(false)
  const [gameOver, setGameOver] = useState(false)
  const [score, setScore] = useState(0)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")

    canvas.width = 1000
    canvas.height = 400

    let obstacles = []
    let obstacleTimer = 0
    let localScore = 0
    let animationFrame

    const player = {
      x: 120,
      y: 260,
      width: 40,
      height: 40,
      velocityY: 0,
      gravity: 0.8,
      jumpPower: -14,
      grounded: true,
      rotation: 0
    }

    function reset() {
      obstacles = []
      obstacleTimer = 0
      localScore = 0
      setScore(0)
      setGameOver(false)
      player.y = 260
      player.velocityY = 0
      player.grounded = true
      player.rotation = 0
    }

    function jump() {
      if (gameOver) return reset()

      if (!started) setStarted(true)

      if (player.grounded) {
        player.velocityY = player.jumpPower
        player.grounded = false
      }
    }

    window.onkeydown = (e) => e.code === "Space" && jump()
    window.onclick = jump

    function loop() {
      ctx.fillStyle = "#0f172a"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // ground
      ctx.fillStyle = "#22c55e"
      ctx.fillRect(0, 340, canvas.width, 60)

      if (started && !gameOver) {
        obstacleTimer++

        if (obstacleTimer > 90) {
          obstacles.push({ x: 1000, y: 300, w: 40, h: 40 })
          obstacleTimer = 0
        }

        player.velocityY += player.gravity
        player.y += player.velocityY

        if (player.y >= 260) {
          player.y = 260
          player.grounded = true
        }

        obstacles.forEach(o => o.x -= 6)

        obstacles.forEach(o => {
          if (
            player.x < o.x + o.w &&
            player.x + player.width > o.x &&
            player.y < o.y + o.h &&
            player.y + player.height > o.y
          ) {
            setGameOver(true)
          }
        })

        obstacles = obstacles.filter(o => o.x > -50)

        localScore++
        setScore(Math.floor(localScore / 10))
      }

      // player
      ctx.fillStyle = "#4ade80"
      ctx.fillRect(player.x, player.y, 40, 40)

      // obstacles
      ctx.fillStyle = "#ef4444"
      obstacles.forEach(o => ctx.fillRect(o.x, o.y, o.w, o.h))

      // score
      ctx.fillStyle = "white"
      ctx.font = "20px Arial"
      ctx.fillText("Score: " + score, 20, 30)

      if (!started) {
        ctx.fillText("Klick oder SPACE zum Start", 350, 200)
      }

      if (gameOver) {
        ctx.fillText("GAME OVER - Klick zum Neustart", 300, 200)
      }

      animationFrame = requestAnimationFrame(loop)
    }

    loop()
    return () => cancelAnimationFrame(animationFrame)
  }, [started, gameOver, score])

  return (
    <div className="flex justify-center items-center h-screen bg-black">
      <canvas ref={canvasRef} className="border border-green-500" />
    </div>
  )
}
