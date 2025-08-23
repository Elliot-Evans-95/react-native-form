import {Alert} from "react-native";
import {TransferData} from "@/app/types";

export const onDomesticTransferSubmit = (data: TransferData) => {
    Alert.alert(
        'Domestic Transfer',
        `Transfer £${data.amount} to ${data.recipientName} (Account: ${data.accountNumber})`,
    );
};
