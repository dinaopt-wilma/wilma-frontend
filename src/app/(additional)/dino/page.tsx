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

interface LeaderboardEntry {
    name: string;
    score: number;
    fixed?: boolean;
}

type GameState = "idle" | "playing" | "dead" | "entering_name";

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

function Leaderboard({entries, highlightName, limit}: {
    entries: LeaderboardEntry[];
    highlightName?: string;
    limit?: number;
}) {
    const sorted = [...entries].sort((a, b) => b.score - a.score);

    let displayed = sorted;
    if (limit != null) {
        const top = sorted.slice(0, limit);
        const christian = sorted.find(e => e.name === "Christian");
        const christianInTop = top.some(e => e.name === "Christian");
        displayed = (christian && !christianInTop) ? [...top, christian] : top;
    }

    return (
            <div className="runner-leaderboard">
                <div className="runner-leaderboard-title">LEADERBOARD</div>
                <table className="runner-leaderboard-table">
                    <tbody>
                    {displayed.map((entry, i) => {
                        const globalRank = sorted.findIndex(e => e.name === entry.name);
                        const isChristian = entry.name === "Christian";
                        const isAppended = limit != null && i === displayed.length - 1 && isChristian && globalRank >= limit;
                        const isHighlighted = entry.name === highlightName;
                        return (
                                <tr
                                        key={entry.name + i}
                                        className={[
                                            "runner-leaderboard-row",
                                            isHighlighted ? "runner-leaderboard-row--you" : "",
                                            isChristian ? "runner-leaderboard-row--christian" : "",
                                        ].filter(Boolean).join(" ")}
                                >
                                    <td className="runner-leaderboard-rank">
                                        {isAppended
                                                ? <span>···</span>
                                                : <span>#{globalRank + 1}</span>
                                        }
                                    </td>
                                    <td className="runner-leaderboard-name">
                                        {entry.name}
                                    </td>
                                    <td className="runner-leaderboard-score">
                                        {String(entry.score).padStart(5, "0")}
                                    </td>
                                </tr>
                        );
                    })}
                    </tbody>
                </table>
            </div>
    );
}

const FIXED_ENTRIES: LeaderboardEntry[] = [
    {name: "Lea", score: 99999, fixed: true},
    {name: "Agnes", score: 99998, fixed: true},
    {name: "Nina Optikum", score: 333, fixed: true},
    {name: "Christian", score: 7, fixed: true},
];

function buildLeaderboard(userEntries: LeaderboardEntry[]): LeaderboardEntry[] {
    const fixedNames = new Set(FIXED_ENTRIES.map(e => e.name));
    const filtered = userEntries.filter(e => !fixedNames.has(e.name));
    return [...FIXED_ENTRIES, ...filtered];
}

export default function RunnerGame() {
    const [gs, setGs] = useState<GameState>("idle");
    const [score, setScore] = useState(0);
    const [playerY, setPlayerY] = useState(0);
    const [isJumping, setIsJumping] = useState(false);
    const [obstacles, setObstacles] = useState<Obstacle[]>([]);
    const [clouds, setClouds] = useState<Cloud[]>([]);
    const [groundOff, setGroundOff] = useState(0);
    const [dims, setDims] = useState({w: window.innerWidth, h: window.innerHeight});
    const [nameInput, setNameInput] = useState("");
    const [pendingScore, setPendingScore] = useState(0);
    const [userEntries, setUserEntries] = useState<LeaderboardEntry[]>(() => {
        try {
            return JSON.parse(localStorage.getItem("runner_entries") ?? "[]");
        } catch {
            return [];
        }
    });
    const [highlightName, setHighlightName] = useState<string | undefined>();

    const W = dims.w, H = dims.h;
    const GROUND_Y = H * 0.72;

    const velY = useRef(0);
    const onGround = useRef(true);
    const frameRef = useRef(0);
    const frameCount = useRef(0);
    const pY = useRef(GROUND_Y);
    const obsRef = useRef<Obstacle[]>([]);
    const cloudsRef = useRef<Cloud[]>([
        {id: 1, x: W * 0.25, y: H * 0.1},
        {id: 2, x: W * 0.6, y: H * 0.18},
    ]);
    const spdRef = useRef(BASE_SPEED);
    const scoreRef = useRef(0);
    const gsRef = useRef<GameState>("idle");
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
        const finalScore = scoreRef.current;
        setScore(finalScore);
        setPlayerY(pY.current);
        setObstacles([...obsRef.current]);
        gsRef.current = "dead";
        setGs("dead");

        if (finalScore > 0) {
            setPendingScore(finalScore);
            setTimeout(() => {
                gsRef.current = "entering_name";
                setGs("entering_name");
            }, 600);
        }
    }, []);

    const jump = useCallback(() => {
        if (gsRef.current === "dead" || gsRef.current === "entering_name") return;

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
        setNameInput("");

        gsRef.current = "playing";
        setGs("playing");
    }, []);

    const submitName = useCallback(() => {
        const name = nameInput.trim();
        if (name) {
            const newEntry: LeaderboardEntry = {name, score: pendingScore};
            const updated = [...userEntries.filter(e => e.name !== name), newEntry]
                    .sort((a, b) => b.score - a.score)
                    .slice(0, 20);
            setUserEntries(updated);
            setHighlightName(name);
            try {
                localStorage.setItem("runner_entries", JSON.stringify(updated));
            } catch {
            }
        }
        gsRef.current = "dead";
        setGs("dead");
    }, [nameInput, pendingScore, userEntries]);

    const skipName = useCallback(() => {
        gsRef.current = "dead";
        setGs("dead");
    }, []);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (gsRef.current === "entering_name") return;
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
                    .map(c => ({...c, x: c.x - spd * 0.3}))
                    .filter(c => c.x > -120)
                    .concat(!last || last.x < w - w * 0.25 ? [{
                        id: Math.random(),
                        x: w + 10,
                        y: 15 + Math.random() * gY * 0.35,
                    }] : []);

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
    const allEntries = buildLeaderboard(userEntries);

    return (
            <div className="runner-game"
                 onClick={gs === "dead" ? restart : (gs === "entering_name" ? undefined : jump)}>
                {clouds.map((c) => (
                        <div key={c.id} className="runner-cloud" style={{left: c.x, top: c.y}}/>
                ))}

                <div className="runner-ground-line" style={{top: GROUND_Y + CHAR_H}}/>

                {Array.from({length: dotCount}).map((_, i) => (
                        <div key={i} className="runner-ground-dot"
                             style={{
                                 top: GROUND_Y + CHAR_H + 6,
                                 left: ((i * 34 + groundOff + 40) % (W + 34)) - 8,
                                 width: i % 3 === 0 ? 4 : 2,
                                 height: i % 3 === 0 ? 3 : 2,
                             }}
                        />
                ))}

                <div style={{position: "absolute", left: CHAR_X, top: playerY, width: CHAR_W, height: CHAR_H}}>
                    <Character isJumping={isJumping}/>
                </div>

                {obstacles.map((o) => <ObstacleEl key={o.id} o={o}/>)}

                {/* Current score — top left */}
                <div className="runner-hud runner-hud-left">
                    <span className="runner-hud-score">{String(score).padStart(5, "0")}</span>
                </div>

                {/* Permanent compact leaderboard — top right, visible during play */}
                <div className="runner-hud-leaderboard">
                    <Leaderboard entries={allEntries} highlightName={highlightName} limit={5}/>
                </div>

                {/* Name entry overlay */}
                {gs === "entering_name" && (
                        <div className="runner-overlay" onClick={e => e.stopPropagation()}>
                            <div className="runner-title">NICE RUN!</div>
                            <div style={{marginTop: 8, marginBottom: 20}}>Score: {pendingScore}</div>
                            <div className="runner-name-prompt">
                                <label className="runner-name-label">Enter your name for the leaderboard</label>
                                <input
                                        className="runner-name-input"
                                        type="text"
                                        maxLength={20}
                                        placeholder="Your name"
                                        value={nameInput}
                                        onChange={e => setNameInput(e.target.value)}
                                        onKeyDown={e => {
                                            if (e.key === "Enter") submitName();
                                        }}
                                        autoFocus
                                />
                                <button
                                        className="runner-name-submit"
                                        onClick={submitName}
                                        disabled={!nameInput.trim()}
                                        style={{
                                            opacity: nameInput.trim() ? 1 : 0.4,
                                            cursor: nameInput.trim() ? "pointer" : "default",
                                        }}
                                >
                                    SUBMIT
                                </button>
                                <button className="runner-name-skip" onClick={skipName}>
                                    skip
                                </button>
                            </div>
                        </div>
                )}

                {/* Idle overlay */}
                {gs === "idle" && (
                        <div className="runner-overlay">
                            <div className="runner-title">Wilma Jump</div>
                            <div className="runner-button" style={{marginTop: 16}}>TAP TO START</div>
                        </div>
                )}

                {/* Game over overlay — top 5 + Christian */}
                {gs === "dead" && (
                        <div className="runner-overlay">
                            <div className="runner-title">GAME OVER</div>
                            <div style={{marginTop: 8, marginBottom: 16}}>Score: {score}</div>
                            <Leaderboard entries={allEntries} highlightName={highlightName} limit={5}/>
                            <div style={{marginTop: 20, opacity: 0.7}}>TAP TO RESTART</div>
                        </div>
                )}
            </div>
    );
}