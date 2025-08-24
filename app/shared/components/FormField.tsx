import React from 'react';
import {
  View,
  Text,
  TextInput,
  TextInputProps,
} from 'react-native';
import { Control, Controller, FieldError } from 'react-hook-form';
import { styles } from './FormField.styles';

interface FormFieldProps extends Omit<TextInputProps, 'value' | 'onChangeText'> {
  name: string;
  control: Control<any>;
  label: string;
  error?: FieldError;
  rules?: Record<string, any>;
}

const FormField = ({
  name,
  control,
  label,
  error,
  rules,
  ...textInputProps
}: FormFieldProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={[styles.input, error && styles.inputError]}
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            {...textInputProps}
          />
        )}
      />
      {error ? (
        <Text style={styles.errorText}>{error.message}</Text>
      ): null}
    </View>
  );
};


export default FormField;
