import { useProjectStore } from "../store/project.ts";
import { useShallow } from "zustand/react/shallow";

export default (): [string | null, (value: string | null) => void] => {
    const { value, set } = useProjectStore(
        useShallow((state) => ({
            value: state.project.public_information.rejection_reason,
            set: state.setPublicRejectionReason,
        }))
    );

    return [value ?? null, set];
};
