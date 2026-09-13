import { useProjectStore } from "../store/project.ts";
import { useShallow } from "zustand/react/shallow";

export default (): [
    {
        [key: string]: string | null;
    },
    (item: string, value: string | null) => void,
] => {
    const { value, set } = useProjectStore(
        useShallow((s) => ({
            value: Object.fromEntries(
                s.project.funding.map((item) => [item.agency, item.identifier])
            ) as {
                [key: string]: string | null;
            },
            set: s.setFundingItem,
        }))
    );

    return [value ?? {}, set];
};
