import { useEffect, useRef } from 'react';

// Brick layout: one row per array, 1 is a brick. The 48 bricks are the score that wins.
const BRICKS = [
  [1, 0, 1, 0, 0, 1, 1, 1, 0, 1, 0, 1, 0],
  [1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0],
  [1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0],
  [1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0],
  [1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1],
  [0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0],
  [0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0],
  [0, 0, 1, 0, 0, 1, 1, 1, 0, 0, 0, 1, 0],
];

const WIDTH = 1150;
const HEIGHT = 500;
const BALL_RADIUS = 10;
const PADDLE_HEIGHT = 10;
const PADDLE_WIDTH = 75;
const BRICK_WIDTH = 75;
const BRICK_HEIGHT = 20;
const BRICK_PADDING = 10;
const BRICK_OFFSET_TOP = 30;
const BRICK_OFFSET_LEFT = 30;
const WIN_SCORE = 48;

// Speeds are distances per game step. The game runs 60 steps a second at every display rate.
const BALL_SPEED = 2;
const PADDLE_SPEED = 7;
const STEP_MS = 1000 / 60;
const MAX_LAG_MS = 100;

// The game's own colors: the ball and paddle, the bricks and the text. They are drawn on a
// canvas, outside the stylesheet.
const BALL_COLOR = '#434c56';
const BRICK_COLOR = '#c73938';
const TEXT_COLOR = '#f0f2f3';

type Brick = { x: number; y: number; alive: boolean };

// The 404 page's game. A win or a loss returns to the home page.
const BreakoutGame = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');

    if (!canvas || !ctx) return;

    const bricks: Brick[][] = BRICKS.map((row) =>
      row.map((status) => ({ x: 0, y: 0, alive: status === 1 })),
    );

    let x = canvas.width / 2;
    let y = canvas.height - 30;
    let dx = BALL_SPEED;
    let dy = -BALL_SPEED;
    let paddleX = (canvas.width - PADDLE_WIDTH) / 2;
    let rightPressed = false;
    let leftPressed = false;
    let score = 0;
    let lives = 3;
    let frame = 0;

    const home = () => {
      window.location.href = '/';
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') rightPressed = true;
      else if (event.key === 'ArrowLeft') leftPressed = true;
    };

    const onKeyUp = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') rightPressed = false;
      else if (event.key === 'ArrowLeft') leftPressed = false;
    };

    const onMouseMove = (event: MouseEvent) => {
      // The canvas shrinks with the window, so the pointer position is scaled to canvas pixels.
      const rect = canvas.getBoundingClientRect();
      const relativeX = ((event.clientX - rect.left) * canvas.width) / rect.width;

      if (relativeX > 0 && relativeX < canvas.width) {
        paddleX = Math.min(Math.max(relativeX - PADDLE_WIDTH / 2, 0), canvas.width - PADDLE_WIDTH);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('keyup', onKeyUp);
    document.addEventListener('mousemove', onMouseMove);

    const collisionDetection = () => {
      for (const row of bricks) {
        for (const brick of row) {
          if (
            brick.alive &&
            x > brick.x &&
            x < brick.x + BRICK_WIDTH &&
            y > brick.y &&
            y < brick.y + BRICK_HEIGHT
          ) {
            dy = -dy;
            brick.alive = false;
            score++;

            if (score === WIN_SCORE) home();
          }
        }
      }
    };

    const drawBall = () => {
      ctx.beginPath();
      ctx.arc(x, y, BALL_RADIUS, 0, Math.PI * 2);
      ctx.fillStyle = BALL_COLOR;
      ctx.fill();
      ctx.closePath();
    };

    const drawPaddle = () => {
      ctx.beginPath();
      ctx.rect(paddleX, canvas.height - PADDLE_HEIGHT, PADDLE_WIDTH, PADDLE_HEIGHT);
      ctx.fillStyle = BALL_COLOR;
      ctx.fill();
      ctx.closePath();
    };

    const drawBricks = () => {
      bricks.forEach((row, rowIndex) => {
        row.forEach((brick, columnIndex) => {
          if (!brick.alive) return;

          brick.x = columnIndex * (BRICK_WIDTH + BRICK_PADDING) + BRICK_OFFSET_LEFT;
          brick.y = rowIndex * (BRICK_HEIGHT + BRICK_PADDING) + BRICK_OFFSET_TOP;
          ctx.beginPath();
          ctx.rect(brick.x, brick.y, BRICK_WIDTH, BRICK_HEIGHT);
          ctx.fillStyle = BRICK_COLOR;
          ctx.fill();
          ctx.closePath();
        });
      });
    };

    const drawText = () => {
      ctx.font = '16px Helvetica';
      ctx.fillStyle = TEXT_COLOR;
      ctx.fillText(`Score: ${score}`, 8, 20);
      ctx.fillText(`Lives: ${lives}`, canvas.width - 65, 20);
    };

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawBricks();
      drawBall();
      drawPaddle();
      drawText();
    };

    // One step of the game.
    const update = () => {
      collisionDetection();

      if (x + dx > canvas.width - BALL_RADIUS || x + dx < BALL_RADIUS) dx = -dx;

      if (y + dy < BALL_RADIUS) {
        dy = -dy;
      } else if (y + dy > canvas.height - BALL_RADIUS) {
        if (x > paddleX && x < paddleX + PADDLE_WIDTH) {
          dy = -dy;
        } else {
          lives--;

          if (!lives) {
            home();
          } else {
            x = canvas.width / 2;
            y = canvas.height - 30;
            dx = BALL_SPEED;
            dy = -BALL_SPEED;
            paddleX = (canvas.width - PADDLE_WIDTH) / 2;
          }
        }
      }

      if (rightPressed && paddleX < canvas.width - PADDLE_WIDTH) paddleX += PADDLE_SPEED;
      else if (leftPressed && paddleX > 0) paddleX -= PADDLE_SPEED;

      x += dx;
      y += dy;
    };

    let last = 0;
    let lag = 0;

    const loop = (time: number) => {
      if (last) lag += Math.min(time - last, MAX_LAG_MS);
      last = time;
      render();

      while (lag >= STEP_MS) {
        update();
        lag -= STEP_MS;
      }

      frame = requestAnimationFrame(loop);
    };

    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('keyup', onKeyUp);
      document.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="content__game" width={WIDTH} height={HEIGHT} />;
};

export default BreakoutGame;
