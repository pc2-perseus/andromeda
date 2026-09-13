import React from "react";

export default function useDebouncedControlledValue<T>({
    value,
    onChange,
    delay = 1000,
}: {
    value: T;
    onChange: (value: T) => void;
    delay?: number;
}): [T, (value: T) => void] {
    const [state, setState] = React.useState({
        controlledValue: value,
        value,
    });

    let currentValue = state.value;

    if (!Object.is(value, state.controlledValue)) {
        currentValue = value;
        setState({
            controlledValue: value,
            value,
        });
    }

    React.useEffect(() => {
        if (Object.is(currentValue, value)) {
            return;
        }

        const timeout = window.setTimeout(() => {
            onChange(currentValue);
        }, delay);

        return () => window.clearTimeout(timeout);
    }, [currentValue, delay, onChange, value]);

    const setValue = React.useCallback(
        (nextValue: T) => {
            setState({
                controlledValue: value,
                value: nextValue,
            });
        },
        [value]
    );

    return [currentValue, setValue];
}
