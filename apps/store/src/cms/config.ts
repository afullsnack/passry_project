import { defineCms } from "@tanstack/cms"
import { collections } from "./collections"

export const cms = defineCms({
  collections,
  documentState: {
    type: "review",
    autoApprove: false,
  },
})
