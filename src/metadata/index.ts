import { t } from "@lingui/core/macro";

export interface LayoutMetadata {
  title: string;
  description: string;
}

export const getHeadMetadata = () => {
  return {
    title: t`Your amazing page`,
    description: t`Your amazing description`,
  }
}
