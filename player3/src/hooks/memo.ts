import { useState } from "react";

// React Compiler memoises on reference identity, not on value. This keeps the
// previous reference while the new value serialises to the same JSON, so
// consumers only see a new reference when the data actually changes.
export function useJsonStable<T>(value: T): T {
    const json = JSON.stringify(value);
    const [stable, setStable] = useState({ json, value });
    if (stable.json !== json) {
        setStable({ json, value });
        return value;
    }
    return stable.value;
}
