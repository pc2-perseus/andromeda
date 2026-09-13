import { useProjectStore } from "../store/project.ts";
import { useShallow } from "zustand/react/shallow";

export default (): [string | null, (value: string | null) => void] => {
    const { value, set } = useProjectStore(
        useShallow((state) => ({
            value: state.project.public_information.links.join("\n"),
            set: state.setPublicLinks,
        }))
    );

    return [value, set];
};
