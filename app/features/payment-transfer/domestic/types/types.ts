import {TransferData} from "@/app/shared/types/types";
import { z } from "zod";
import { domesticTransferSchema } from "@/app/utils/validation";

export interface DomesticTransferData extends TransferData {}

// Zod inferred type for domestic transfer
export type DomesticTransferFormData = z.infer<typeof domesticTransferSchema>;
