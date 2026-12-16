import makeAPICall from "../../../api/makeAPICall.ts";
import { HTTPMethod } from "../../../api/HTTPMethod.ts";
import type {
    AccountRequestResponse,
    AccountRequestSubmission,
} from "../types/AccountRequest.ts";

export default async function submitAccountRequest(
    submission: AccountRequestSubmission
): Promise<AccountRequestResponse> {
    return await makeAPICall<AccountRequestResponse>(
        HTTPMethod.POST,
        "/perseus/service/Andromeda/account-request",
        submission
    );
}
