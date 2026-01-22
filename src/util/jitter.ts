interface JitterConfig {
    jitterFactor?: number;
}

export const calculateJitteredData = <T extends Record<string, any>>(
    data: T[],
    xKey: keyof T,
    yKey: keyof T,
    config: JitterConfig = {}
): (T & { x_jittered: number; y_jittered: number })[] => {
    const counts = new Map<string, number>();
    const JITTER_FACTOR = config.jitterFactor ?? 0.05;

    const jitteredData: (T & { x_jittered: number; y_jittered: number })[] = [];

    data.forEach((d) => {
        const x = d[xKey] as number;
        const y = d[yKey] as number;

        const key = `${x.toFixed(2)},${y.toFixed(2)}`;

        const xNum = Number(x.toFixed(2));
        const yNum = Number(y.toFixed(2));

        if (!counts.has(key)) {
            counts.set(key, 1);
            jitteredData.push({
                ...d,
                x_jittered: xNum,
                y_jittered: yNum,
            });
        } else {
            const count = counts.get(key)!;
            counts.set(key, count + 1);

            const angle = (count * 2 * Math.PI) / 8;
            const radius = Math.ceil(count / 8) * JITTER_FACTOR;

            jitteredData.push({
                ...d,
                x_jittered: xNum + Math.cos(angle) * radius,
                y_jittered: yNum + Math.sin(angle) * radius,
            });
        }
    });

    return jitteredData;
};