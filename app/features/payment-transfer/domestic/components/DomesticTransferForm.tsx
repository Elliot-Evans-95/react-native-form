import React from "react";
import {useForm} from "react-hook-form";
import {KeyboardAvoidingView, ScrollView, StyleSheet, Text, TouchableOpacity} from "react-native";
import {DomesticTransferData} from "@/app/features/payment-transfer/domestic/types/types";
import FormField from "@/app/shared/components/FormField";
import {validationRules} from "@/app/utils/validation";
import {onDomesticTransferSubmit} from "@/app/shared/helpers/transferSubmission";

export const DomesticTransferForm = ({ state, descriptors, navigation, position }) => {
    const {
        control,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<DomesticTransferData>({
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
                    rules={validationRules.recipientName}
                    error={errors.recipientName}
                    autoCapitalize="words"
                />

                <FormField
                    name="accountNumber"
                    control={control}
                    label="Account Number"
                    placeholder="Enter account number"
                    rules={validationRules.accountNumber}
                    error={errors.accountNumber}
                    keyboardType="numeric"
                />

                <FormField
                    name="amount"
                    control={control}
                    label="Amount (£)"
                    placeholder="0.00"
                    rules={validationRules.amount}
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

const styles = StyleSheet.create({
    screenContainer: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    header: {
        backgroundColor: '#fff',
        paddingTop: 50,
        paddingBottom: 20,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 4,
    },
    headerSubtitle: {
        fontSize: 16,
        color: '#666',
    },
    container: {
        flex: 1,
    },
    formContainer: {
        flex: 1,
        padding: 20,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 14,
        color: '#666',
        marginBottom: 24,
    },
    submitButton: {
        backgroundColor: '#127067',
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 40,
    },
    submitButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    tabBar: {
        backgroundColor: '#fff',
        elevation: 0,
        shadowOpacity: 0,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    tabLabel: {
        fontSize: 14,
        fontWeight: '600',
        textTransform: 'none',
    },
    tabIndicator: {
        backgroundColor: '#127067',
        height: 3,
    },
});
