import { useState, useEffect } from "react";

export function useLocalStorageState(initialState, key) {
  const [value, setValue] = useState(function () {
    // THIS FUNCITON IS RUNNED BY REACT ONLY IN THE INITIAL RENDER NOT IN THE SUBSEQUENT RENDERS AND WE SHOULD NOT CALL A FUNTION IN USE STATE , IT'S A BAD PRACTICE.
    const storedValue = localStorage.getItem(key);
    return storedValue ? JSON.parse(storedValue) : initialState;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [value, key]);
  return [value, setValue];
}
