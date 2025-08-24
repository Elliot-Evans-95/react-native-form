import React from "react";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {KeyboardAvoidingView, ScrollView, Text, TouchableOpacity} from "react-native";
import {DomesticTransferFormData} from "@/app/features/payment-transfer/domestic/types/types";
import FormField from "@/app/shared/components/FormField";
import {domesticTransferSchema} from "@/app/utils/validation";
import {onDomesticTransferSubmit} from "@/app/shared/helpers/transferSubmission";
import { styles } from './DomesticTransferForm.styles';

export const DomesticTransferForm = () => {
    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<DomesticTransferFormData>({
        resolver: zodResolver(domesticTransferSchema),
        defaultValues: {
            recipientName: '',
            accountNumber: '',
            amount: '',
        },
    });

    return (
        <KeyboardAvoidingView
            style={styles.container}
        >
            <ScrollView style={styles.formContainer} showsVerticalScrollIndicator={false}>
                <Text style={styles.title}>Domestic Transfer</Text>
                <Text style={styles.subtitle}>Send money to another person in the UK</Text>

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

