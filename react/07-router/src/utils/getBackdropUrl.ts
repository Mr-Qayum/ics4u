import { IMAGE_PLACEHOLDER, ORIGINAL_IMAGE_BASE_URL } from "../constants";

export const getBackdropUrl = (fileName: string) => (fileName ? `${ORIGINAL_IMAGE_BASE_URL}${fileName}` : IMAGE_PLACEHOLDER);
