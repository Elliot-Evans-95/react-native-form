import {TransferData} from "@/app/shared/types/types";
import { z } from "zod";
import { internationalTransferSchema } from "@/app/utils/validation";

export interface InternationalTransferData extends TransferData {
    iban: string;
    swiftCode: string;
}

// Zod inferred type for international transfer
export type InternationalTransferFormData = z.infer<typeof internationalTransferSchema>;
