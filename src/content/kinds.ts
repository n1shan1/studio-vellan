/** What people can ask about. Kept apart from the form rules, so that the browser doesn't load the validation library. */
export const KINDS = { apartment: "An apartment", house: "A house", cafe: "A café or shop", other: "Something else" } as const;
