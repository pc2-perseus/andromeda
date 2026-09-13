import { useProjectStore } from "../store/project.ts";
import { useCallback } from "react";
import { useShallow } from "zustand/react/shallow";

export default (
    name: string
): [string | null, (value: string | null) => void] => {
    const { value, setFundingItem } = useProjectStore(
        useShallow((s) => ({
            value:
                name === "other"
                    ? (s.project.custom_fields.funding?.other ?? null)
                    : (() => {
                          const baseName = name.endsWith("$org")
                              ? name.slice(0, -4)
                              : name;
                          const funding = s.project.funding.find((item) => {
                              if (item.agency === baseName) {
                                  return true;
                              }

                              return item.agency.startsWith(`${baseName}, `);
                          });

                          if (!funding) {
                              return null;
                          }

                          if (name.endsWith("$org")) {
                              return funding.agency
                                  .slice(baseName.length + 2)
                                  .trim();
                          }

                          return funding.identifier;
                      })(),
            setFundingItem: s.setFundingItem,
        }))
    );

    const set = useCallback(
        (next: string | null) => {
            setFundingItem(name, next);
        },
        [name, setFundingItem]
    );

    return [value ?? null, set];
};
