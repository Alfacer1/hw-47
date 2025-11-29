import React from 'react';
import { useFormik } from 'formik';
import { signupSchema } from '../validationSchema';

const initialValues = {
  name: '',
  email: '',
  password: '',
};

const SignupForm = () => {
  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: signupSchema,
    
    onSubmit: (values, { setSubmitting, resetForm }) => {
      console.log('Дані форми відправлено:', values);
      
      setTimeout(() => {
        alert(`Реєстрація успішна! Дані: ${JSON.stringify(values, null, 2)}`);
        
        resetForm();
        setSubmitting(false);
      }, 1000);
    },
  });

  return (
    <form onSubmit={formik.handleSubmit} style={{ display: 'flex', flexDirection: 'column', maxWidth: '350px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px', gap: '15px', fontFamily: 'Arial' }}>
      <h2>Реєстрація</h2>

      <div>
        <label htmlFor="name" style={{ display: 'block', marginBottom: '5px' }}>Ім'я:</label>
        <input
          id="name"
          name="name"
          type="text"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.name}
          style={{ width: '100%', padding: '10px', boxSizing: 'border-box' }}
        />
        {formik.touched.name && formik.errors.name ? (
          <div style={{ color: '#d9534f', fontSize: '12px', marginTop: '5px' }}>{formik.errors.name}</div>
        ) : null}
      </div>

      <div>
        <label htmlFor="email" style={{ display: 'block', marginBottom: '5px' }}>Email:</label>
        <input
          id="email"
          name="email"
          type="email"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.email}
          style={{ width: '100%', padding: '10px', boxSizing: 'border-box' }}
        />
        {formik.touched.email && formik.errors.email ? (
          <div style={{ color: '#d9534f', fontSize: '12px', marginTop: '5px' }}>{formik.errors.email}</div>
        ) : null}
      </div>

      <div>
        <label htmlFor="password" style={{ display: 'block', marginBottom: '5px' }}>Пароль:</label>
        <input
          id="password"
          name="password"
          type="password"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.password}
          style={{ width: '100%', padding: '10px', boxSizing: 'border-box' }}
        />
        {formik.touched.password && formik.errors.password ? (
          <div style={{ color: '#d9534f', fontSize: '12px', marginTop: '5px' }}>{formik.errors.password}</div>
        ) : null}
      </div>

      <button 
        type="submit" 
        disabled={formik.isSubmitting || !formik.isValid}
        style={{ padding: '10px', backgroundColor: formik.isSubmitting || !formik.isValid ? '#adb5bd' : '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', marginTop: '10px' }}
      >
        {formik.isSubmitting ? 'Відправлення...' : 'Зареєструватися'}
      </button>
    </form>
  );
};

export default SignupForm;