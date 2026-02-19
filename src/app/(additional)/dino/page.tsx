"use client";
import {useCallback, useEffect, useRef, useState} from "react";
import "./styles.css";

const CHARACTER_SRC: string = "/images/wilma/multitask.png";

const CHAR_W = 75, CHAR_H = 75, CHAR_X = 80;
const GRAVITY = 0.6, JUMP_FORCE = -13;
const BASE_SPEED = 5, SPEED_INC = 0.0008;
const GAP_MIN = 280, GAP_MAX = 520;

const OBS_TYPES = [
    {width: 22, height: 48}, {width: 38, height: 56},
    {width: 22, height: 36}, {width: 52, height: 48},
];

interface Obstacle {
    id: number;
    x: number;
    y: number;
    width: number;
    height: number;
}

interface Cloud {
    id: number;
    x: number;
    y: number;
}

type GameState = "idle" | "playing" | "dead";

function mkObstacle(x: number, groundY: number): Obstacle {
    const t = OBS_TYPES[Math.floor(Math.random() * OBS_TYPES.length)];
    return {id: Math.random(), x, width: t.width, height: t.height, y: groundY + CHAR_H - t.height};
}

function Character({isJumping}: { isJumping: boolean }) {
    return (
            <div className={`runner-character ${isJumping ? "jumping" : ""}`}>
                <img src={CHARACTER_SRC} alt="character"/>
            </div>
    );
}

function ObstacleEl({o}: { o: Obstacle }) {
    const segs = Math.floor(o.height / 20) + 1;
    return (
            <div className="runner-obstacle" style={{left: o.x, top: o.y, width: o.width, height: o.height}}>
                {Array.from({length: segs}).map((_, i) => (
                        <div key={i} className={i === 0 ? "runner-obstacle-top" : "runner-obstacle-body"}
                             style={{
                                 width: i === 0 ? o.width : o.width - 6,
                                 height: i === 0 ? 14 : Math.floor((o.height - 16) / (segs - 1)),
                             }}
                        />
                ))}
            </div>
    );
}

export default function RunnerGame() {
    const [gs, setGs] = useState<GameState>("idle");
    const [score, setScore] = useState(0);
    const [highScore, setHighScore] = useState(() => {
        try {
            return parseInt(localStorage.getItem("runner_hs") ?? "0");
        } catch {
            return 0;
        }
    });
    const [playerY, setPlayerY] = useState(0);
    const [isJumping, setIsJumping] = useState(false);
    const [obstacles, setObstacles] = useState<Obstacle[]>([]);
    const [clouds, setClouds] = useState<Cloud[]>([]);
    const [groundOff, setGroundOff] = useState(0);
    const [dims, setDims] = useState({w: window.innerWidth, h: window.innerHeight});

    const W = dims.w, H = dims.h;
    const GROUND_Y = H * 0.72;

    const velY = useRef(0);
    const onGround = useRef(true);
    const frameRef = useRef(0);
    const frameCount = useRef(0);
    const pY = useRef(GROUND_Y);
    const obsRef = useRef<Obstacle[]>([]);
    const cloudsRef = useRef<Cloud[]>([{id: 1, x: W * 0.25, y: H * 0.1}, {id: 2, x: W * 0.6, y: H * 0.18}]);
    const spdRef = useRef(BASE_SPEED);
    const scoreRef = useRef(0);
    const gsRef = useRef<GameState>("idle");
    const hsRef = useRef(highScore);
    const groundYRef = useRef(GROUND_Y);

    useEffect(() => {
        groundYRef.current = GROUND_Y;
        pY.current = GROUND_Y;
    }, [GROUND_Y]);

    useEffect(() => {
        const onResize = () => setDims({w: window.innerWidth, h: window.innerHeight});
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, []);

    useEffect(() => {
        setPlayerY(GROUND_Y);
    }, [GROUND_Y]);

    const die = useCallback(() => {
        const hs = Math.max(scoreRef.current, hsRef.current);
        try {
            localStorage.setItem("runner_hs", String(hs));
        } catch {}

        hsRef.current = hs;
        setHighScore(hs);
        setScore(scoreRef.current);
        setPlayerY(pY.current);
        setObstacles([...obsRef.current]);

        gsRef.current = "dead";
        setGs("dead");
    }, []);

    const jump = useCallback(() => {
        if (gsRef.current === "dead") return;

        if (gsRef.current === "idle") {
            gsRef.current = "playing";
            setGs("playing");
        }

        if (onGround.current) {
            velY.current = JUMP_FORCE;
            onGround.current = false;
            setIsJumping(true);
        }
    }, []);

    const restart = useCallback(() => {
        velY.current = 0;
        onGround.current = true;
        pY.current = groundYRef.current;
        obsRef.current = [];
        spdRef.current = BASE_SPEED;
        scoreRef.current = 0;
        frameCount.current = 0;

        setPlayerY(groundYRef.current);
        setObstacles([]);
        setScore(0);
        setIsJumping(false);

        gsRef.current = "playing";
        setGs("playing");
    }, []);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.code === "Space" || e.code === "ArrowUp") {
                e.preventDefault();
                jump();
            }
        };

        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [jump]);

    useEffect(() => {
        if (gs !== "playing") return;

        const gY = groundYRef.current;
        const w = W;

        const tick = () => {
            frameCount.current++;
            const spd = spdRef.current;

            velY.current += GRAVITY;
            pY.current += velY.current;

            if (pY.current >= gY) {
                pY.current = gY;
                velY.current = 0;

                if (!onGround.current) {
                    onGround.current = true;
                    setIsJumping(false);
                }
            }

            spdRef.current = BASE_SPEED + frameCount.current * SPEED_INC;
            scoreRef.current = Math.floor(frameCount.current / 6);

            let obs = obsRef.current.map(o => ({...o, x: o.x - spd})).filter(o => o.x > -100);
            const rightmost = obs.reduce((m, o) => Math.max(m, o.x + o.width), 0);
            if (rightmost < w - (GAP_MIN + Math.random() * (GAP_MAX - GAP_MIN)))
                obs = [...obs, mkObstacle(w + 40, gY)];

            obsRef.current = obs;

            const last = cloudsRef.current.at(-1);

            cloudsRef.current = cloudsRef.current
                    .map(c => ({...c, x: c.x - spd * 0.3})).filter(c => c.x > -120)
                    .concat(!last || last.x < w - w * 0.25 ? [{
                        id: Math.random(),
                        x: w + 10,
                        y: 15 + Math.random() * gY * 0.35
                    }] : []);

            // Collision
            const cl = CHAR_X + 6, cr = CHAR_X + CHAR_W - 6;
            const ct = pY.current + 6, cb = pY.current + CHAR_H - 4;
            for (const ob of obs) {
                if (cr > ob.x + 3 && cl < ob.x + ob.width - 3 && cb > ob.y + 4 && ct < ob.y + ob.height) {
                    die();
                    return;
                }
            }

            setPlayerY(pY.current);

            if (frameCount.current % 2 === 0) {
                setObstacles([...obs]);
                setClouds([...cloudsRef.current]);
                setGroundOff((g) => (g - spd) % 40);
                setScore(scoreRef.current);
            }

            frameRef.current = requestAnimationFrame(tick);
        };

        frameRef.current = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frameRef.current);
    }, [gs, W, die]);

    const dotCount = Math.ceil(W / 34) + 2;

    return (
            <div className="runner-game" onClick={gs === "dead" ? restart : jump}>
                {clouds.map((c) => <div key={c.id} className="runner-cloud" style={{left: c.x, top: c.y}}/>)}

                <div className="runner-ground-line" style={{top: GROUND_Y + CHAR_H}}/>

                {Array.from({length: dotCount}).map(
                        (_, i) => (
                                <div key={i} className="runner-ground-dot"
                                     style={{
                                         top: GROUND_Y + CHAR_H + 6,
                                         left: ((i * 34 + groundOff + 40) % (W + 34)) - 8,
                                         width: i % 3 === 0 ? 4 : 2,
                                         height: i % 3 === 0 ? 3 : 2,
                                     }}
                                />
                        )
                )}

                <div style={{position: "absolute", left: CHAR_X, top: playerY, width: CHAR_W, height: CHAR_H,}}>
                    <Character isJumping={isJumping}/>
                </div>

                {obstacles.map((o) => <ObstacleEl key={o.id} o={o}/>)}

                <div className="runner-hud runner-hud-left">
                    HI{" "}
                    <span className="runner-hud-score"> {String(highScore).padStart(5, "0")}</span>
                </div>

                <div className="runner-hud runner-hud-right">
                    <span className="runner-hud-score">{String(score).padStart(5, "0")}</span>
                </div>

                {(gs === "idle" || gs === "dead") && (
                        <div className="runner-overlay">
                            {gs === "dead" ? (
                                    <>
                                        <div className="runner-title">
                                            GAME OVER
                                        </div>

                                        <div style={{marginTop: 8}}>
                                            Score: {score}
                                        </div>

                                        {score > 0 && score >= highScore && (
                                                <div className="runner-badge">
                                                    NEW HIGH SCORE
                                                </div>
                                        )}

                                        <div style={{marginTop: 16, opacity: 0.7,}}>
                                            TAP TO RESTART
                                        </div>
                                    </>
                            ) : (
                                    <>
                                        <div className="runner-title">
                                            Wilma Jump
                                        </div>

                                        <div className="runner-button">
                                            TAP TO START
                                        </div>
                                    </>
                            )}
                        </div>
                )}
            </div>
    );
}