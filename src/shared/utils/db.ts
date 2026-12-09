// eslint-disable-next-line unicorn/prevent-abbreviations
export const commonOmittedFields = {
    createdAt: true,
    deletedAt: true,
    updatedAt: true,
  } as const
  
export const omittedAuditedFields = {
    ...commonOmittedFields,
    createdBy: true,
    updatedBy: true,
} as const
  