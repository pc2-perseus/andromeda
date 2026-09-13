import { useProjectStore } from "../store/project.ts";
import { useShallow } from "zustand/react/shallow";

export default (): [boolean, (value: boolean) => void] => {
    const { value, set } = useProjectStore(
        useShallow((state) => ({
            value: state.project.public_information.approval,
            set: state.setIsPublicApproval,
        }))
    );

    return [value, set];
};
