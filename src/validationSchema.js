import * as yup from 'yup';

export const signupSchema = yup.object().shape({
  name: yup
    .string()
    .min(3, 'Ім\'я повинно містити мінімум 3 символи')
    .required('Ім\'я є обов\'язковим полем'),

  email: yup
    .string()
    .email('Введіть коректну адресу електронної пошти')
    .required('Email є обов\'язковим полем'),

  password: yup
    .string()
    .min(8, 'Пароль повинен містити мінімум 8 символів')
    .required('Пароль є обов\'язковим полем'),
});