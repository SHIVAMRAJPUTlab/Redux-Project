import { configureStore } from "@reduxjs/toolkit";
import taskReducer from "../features/tasks/taskSlice";

const loadState = () => {
    try {
        const savedState = localStorage.getItem("taskflow-state");

        if (savedState === null) {
            return undefined;
        }

        return JSON.parse(savedState);
    } catch (error) {
        console.error("Could not load tasks:", error);
        return undefined;
    }
};

const saveState = (state) => {
    try {
        localStorage.setItem("taskflow-state", JSON.stringify(state));
    } catch (error) {
        console.error("Could not save tasks:", error);
    }
};

export const store = configureStore({
    reducer: {
        tasks: taskReducer,
    },

    preloadedState: loadState(),
});

store.subscribe(() => {
    saveState(store.getState());
});