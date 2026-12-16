import React from "react";
import { Button, Tooltip } from "@mui/material";
import { readOnlyMessage } from "../readOnlyMessage.ts";

import useMakePCMutation from "../../../../hooks/useMakePCMutation.ts";
import type {
    MyProject,
    ProjectManagementUser,
} from "../../../../types/project.ts";

export default function MakePC({
    user,
    project,
    readOnly,
}: {
    user: ProjectManagementUser;
    project: MyProject;
    readOnly: boolean;
}): React.ReactElement {
    const { isPending, mutate: makePC } = useMakePCMutation(
        project._id as string
    );
    const personOid = user.person_id;
    const isPC =
        personOid !== null && personOid === project.person_of_contact_id;

    return (
        <Tooltip title={readOnly ? readOnlyMessage : "Make person of contact"}>
            <span>
                <Button
                    variant="outlined"
                    size="small"
                    color="secondary"
                    disabled={readOnly || isPending || isPC}
                    onClick={() => {
                        if (readOnly) return;
                        makePC({ personOid: user.person_id });
                    }}
                >
                    Make PC
                </Button>
            </span>
        </Tooltip>
    );
}
