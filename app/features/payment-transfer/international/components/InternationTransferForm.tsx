import React from "react";
import {KeyboardAvoidingView, ScrollView, Text, TouchableOpacity} from "react-native";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {InternationalTransferFormData} from "@/app/features/payment-transfer/international/types/types";
import FormField from "@/app/shared/components/FormField";
import {internationalTransferSchema} from "@/app/utils/validation";
import { styles } from './InternationalTransferForm.styles';
import {onDomesticTransferSubmit} from "@/app/shared/helpers/transferSubmission";

export const InternationalTransferForm = () => {
    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<InternationalTransferFormData>({
        resolver: zodResolver(internationalTransferSchema),
        defaultValues: {
            recipientName: '',
            accountNumber: '',
            amount: '',
            iban: '',
            swiftCode: '',
        },
    });

    return (
        <KeyboardAvoidingView
            style={styles.container}
        >
            <ScrollView style={styles.formContainer} showsVerticalScrollIndicator={false}>
                <Text style={styles.title}>International Transfer</Text>
                <Text style={styles.subtitle}>Send money to another country</Text>

                <FormField
                    name="recipientName"
                    control={control}
                    label="Recipient Name"
                    placeholder="Enter recipient's full name"
                    error={errors.recipientName}
                    autoCapitalize="words"
                />

                <FormField
                    name="accountNumber"
                    control={control}
                    label="Account Number"
                    placeholder="Enter account number"
                    error={errors.accountNumber}
                    keyboardType="numeric"
                />

                <FormField
                    name="amount"
                    control={control}
                    label="Amount (£)"
                    placeholder="0.00"
                    error={errors.amount}
                    keyboardType="decimal-pad"
                />

                <FormField
                    name="iban"
                    control={control}
                    label="IBAN"
                    placeholder="34-character alphanumeric"
                    error={errors.iban}
                    autoCapitalize="characters"
                    maxLength={34}
                />

                <FormField
                    name="swiftCode"
                    control={control}
                    label="SWIFT Code"
                    placeholder="AAAA-BB-CC-12"
                    error={errors.swiftCode}
                    autoCapitalize="characters"
                    maxLength={11}
                />

                <TouchableOpacity
                    style={styles.submitButton}
                    onPress={handleSubmit(onDomesticTransferSubmit)}
                >
                    <Text style={styles.submitButtonText}>Send Money</Text>
                </TouchableOpacity>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

