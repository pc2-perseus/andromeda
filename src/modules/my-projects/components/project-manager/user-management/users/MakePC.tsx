import React from "react";
import { Button, Tooltip } from "@mui/material";

import useMakePCMutation from "../../../../hooks/useMakePCMutation.ts";
import type {
    MyProject,
    ProjectManagementUser,
} from "../../../../types/project.ts";

export default function MakePC({
    user,
    project,
}: {
    user: ProjectManagementUser;
    project: MyProject;
}): React.ReactElement {
    const { isPending, mutate: makePC } = useMakePCMutation(
        project._id as string
    );
    const personOid = user.person_id;
    const isPC =
        personOid !== null && personOid === project.person_of_contact_id;

    return (
        <Tooltip title="Make person of contact">
            <span>
                <Button
                    variant="outlined"
                    size="small"
                    color="secondary"
                    disabled={isPending || isPC}
                    onClick={() => {
                        makePC({ personOid: user.person_id });
                    }}
                >
                    Make PC
                </Button>
            </span>
        </Tooltip>
    );
}
