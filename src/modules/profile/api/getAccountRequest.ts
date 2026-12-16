import makeAPICall from "../../../api/makeAPICall.ts";
import { HTTPMethod } from "../../../api/HTTPMethod.ts";
import type { AccountRequestResponse } from "../types/AccountRequest.ts";

export default async function getAccountRequest(): Promise<AccountRequestResponse> {
    return await makeAPICall<AccountRequestResponse>(
        HTTPMethod.GET,
        "/perseus/service/Andromeda/account-request"
    );
}
