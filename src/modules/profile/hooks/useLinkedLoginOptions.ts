import type { LoginOption } from "../../login/api/getLoginOptions.ts";
import type { LinkedProvider } from "../../../types/perseus/LinkedProvider.ts";

export default function useLinkedLoginOptions(params: {
    linked: LinkedProvider[];
    options: LoginOption[];
}) {
    const { linked, options } = params;
    const linkedIdentifiers = new Set(linked.map((l) => l.identityProvider));

    return options.map((opt) => ({
        ...opt,
        linked: linkedIdentifiers.has(opt.identifier.toLowerCase()),
        linkable: opt.identifier.toLowerCase() !== "ldap",
    }));
}
