"use client"

import { useState, useEffect, useCallback, useRef } from "react";

// Reusable debounce hook
function useDebounce(value, delay = 500) {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        const timer = setTimeout(() => setDebouncedValue(value), delay);
        return () => clearTimeout(timer); // cancel if value changes before delay passes
    }, [value, delay]);

    return debouncedValue;
}

export default function Page() {
    const [user, setUser] = useState({ name: "", class: "" });
    const debouncedUser = useDebounce(user, 500);

    function handleChange(e) {
        const { name, value } = e.target;
        setUser(prev => ({ ...prev, [name]: value }));
    }

    // Runs only after the user stops typing for 500ms
    useEffect(() => {
        if (debouncedUser.name || debouncedUser.class) {
            console.log("Debounced value:", debouncedUser);
            // e.g. call an API here, validate, save to DB, etc.
        }
    }, [debouncedUser]);

    return (
        <div className="flex gap-10">
            <input
                className="bg-white text-red-500 translate-x-64"
                onChange={handleChange}
                name="name"
                type="text"
                placeholder="Name Here"
            />
            <input
                className="bg-white text-red-500 translate-x-64"
                onChange={handleChange}
                name="class"
                type="text"
                placeholder="Class here"
            />
        </div>
    );
}