import {TransferData} from "@/app/types";

export interface InternationalTransferData extends TransferData{
    iban: string;
    swiftCode: string;
}
