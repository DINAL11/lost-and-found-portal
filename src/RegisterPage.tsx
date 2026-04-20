import React from 'react';
import LayoutDefault from './LayoutDefault';
import {
  Box,
  Button,
  TextField,
  Typography,
  useMediaQuery,
  Alert,
  ToggleButton,
  ToggleButtonGroup,
  FormControl,
  FormLabel,
} from '@mui/material';
import { Formik, Form, Field, type FormikHelpers } from 'formik';
import * as yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { SPACE_TYPES, type SpaceTypeId } from './constants/spaceTypes';
import { useSpace } from './context/SpaceContext';

// Validation schema
const registerSchema = yup.object().shape({
    firstName: yup
        .string()
        .required('First name is required')
        .min(2, 'First name must be at least 2 characters')
        .max(50, 'First name must be less than 50 characters'),
    lastName: yup
        .string()
        .required('Last name is required')
        .min(2, 'Last name must be at least 2 characters')
        .max(50, 'Last name must be less than 50 characters'),
    username: yup
        .string()
        .required('Username is required')
        .min(3, 'Username must be at least 3 characters')
        .max(20, 'Username must be less than 20 characters')
        .matches(/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores'),
    email: yup
        .string()
        .email('Please enter a valid email address')
        .required('Email is required'),
    password: yup
        .string()
        .required('Password is required')
        .min(8, 'Password must be at least 8 characters')
        .matches(/[a-z]/, 'Password must contain at least one lowercase letter')
        .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
        .matches(/[0-9]/, 'Password must contain at least one number')
        .matches(/[!@#$%^&*()\-_=]/, 'Password must contain at least one special character'),
    confirmPassword: yup
        .string()
        .required('Please confirm your password')
        .oneOf([yup.ref('password')], 'Passwords must match'),
    spaceTypeId: yup
        .string()
        .oneOf(SPACE_TYPES.map((s) => s.id))
        .required('Choose an area type'),
});

const emptyValues = {
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    spaceTypeId: "campus" as SpaceTypeId,
};

type FormValues = typeof emptyValues & {
    server?: string;
};

function RegisterPage() {
  const isMobile = useMediaQuery('(max-width:600px)');
  const navigate = useNavigate();
  const { spaceTypeId: contextSpaceId, setSpaceTypeId } = useSpace();

  const initialValues = { ...emptyValues, spaceTypeId: contextSpaceId };

  const handleSubmit = async (
    values: FormValues,
    { setSubmitting, setErrors }: FormikHelpers<FormValues>,
  ) => {
    try {
      const response = await fetch("./Backend/register.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: values.firstName.trim(),
          lastName: values.lastName.trim(),
          username: values.username.trim(),
          email: values.email.trim(),
          password: values.password
        }),
      });

      const data = await response.json();
      if (data.status !== "success") {
        setErrors({ server: data.message || "Registration failed." });
      } else {
        setSpaceTypeId(values.spaceTypeId);
        // Show success message and redirect after 2 seconds
        setErrors({ server: `success:${data.message}` });
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      }
    } catch {
      setErrors({ server: "Server error. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <LayoutDefault>
      <Box
        sx={{
          display: isMobile ? 'block' : 'flex',
          minHeight: '100vh',
          width: '100%',
        }}
      >
        {/* Welcome Left Section */}
        <Box
          sx={{
            background:
              'linear-gradient(165deg, rgba(13,148,136,0.95) 0%, rgba(15,23,42,0.98) 48%, rgba(88,28,135,0.55) 100%)',
            color: 'white',
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: 4,
            borderTopLeftRadius: '12px',
            borderBottomLeftRadius: '12px',
            position: 'relative',
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(circle at 30% 20%, rgba(255,255,255,0.12), transparent 45%)',
              pointerEvents: 'none',
            },
          }}
        >
          <Box component="img" src="./logo.png" alt="Logo" sx={{ width: "auto", height: "auto", mb: 1, position: 'relative', zIndex: 1 }} />
          <Typography variant="h5" sx={{ fontFamily: '"Syne", sans-serif', fontWeight: 800, position: 'relative', zIndex: 1 }}>
            Reunite
          </Typography>
          <Typography align="center" mt={2} maxWidth="300px" sx={{ position: 'relative', zIndex: 1, opacity: 0.92 }}>
            Create your account and pick the kind of place you use most—we will scope listings here as multi-space rolls out.
          </Typography>
        </Box>

        {/* Form Right Section */}
        <Box
          sx={{
            flex: 1,
            bgcolor: 'background.paper',
            padding: 4,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            borderTopRightRadius: '12px',
            borderBottomRightRadius: '12px',
            border: '1px solid',
            borderColor: 'glass.border',
            boxShadow: isMobile ? 'none' : '0 24px 60px rgba(0,0,0,0.35)',
            width: isMobile ? '100%' : 'auto',
          }}
        >
          <Typography variant="h5" gutterBottom sx={{ mb: 1, fontFamily: '"Syne", sans-serif', fontWeight: 800 }}>
            Create your account
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Choose your area type so the experience matches your community.
          </Typography>

          <Formik<FormValues>
            initialValues={initialValues}
            validationSchema={registerSchema}
            onSubmit={handleSubmit}
            validateOnBlur
            validateOnChange
            enableReinitialize
          >
            {({ errors, touched, isSubmitting, isValid, dirty, values, setFieldValue, setFieldTouched }) => (
              <Form>
                <FormControl fullWidth sx={{ mb: 3 }}>
                  <FormLabel sx={{ mb: 1.5, color: 'text.secondary', fontSize: 14 }}>
                    Primary area type
                  </FormLabel>
                  <ToggleButtonGroup
                    exclusive
                    value={values.spaceTypeId}
                    onChange={(_, v: SpaceTypeId | null) => {
                      if (v) {
                        setFieldValue('spaceTypeId', v);
                        setFieldTouched('spaceTypeId', true);
                      }
                    }}
                    sx={{
                      flexWrap: 'wrap',
                      gap: 1,
                      justifyContent: 'flex-start',
                      '& .MuiToggleButton-root': {
                        borderRadius: '12px !important',
                        border: '1px solid',
                        borderColor: 'divider',
                        textTransform: 'none',
                        fontWeight: 600,
                        py: 1,
                        px: 1.5,
                      },
                    }}
                  >
                    {SPACE_TYPES.map((s) => (
                      <ToggleButton key={s.id} value={s.id} size="small">
                        {s.shortLabel}
                      </ToggleButton>
                    ))}
                  </ToggleButtonGroup>
                  {errors.spaceTypeId && (
                    <Typography variant="caption" color="error" sx={{ mt: 1 }}>
                      {errors.spaceTypeId}
                    </Typography>
                  )}
                </FormControl>

                <Field
                  as={TextField}
                  name="firstName"
                  label="First Name"
                  variant="standard"
                  fullWidth
                  sx={{ mb: 2 }}
                  error={touched.firstName && Boolean(errors.firstName)}
                  helperText={touched.firstName && errors.firstName}
                  disabled={isSubmitting}
                />
                <Field
                  as={TextField}
                  name="lastName"
                  label="Last Name"
                  variant="standard"
                  fullWidth
                  sx={{ mb: 2 }}
                  error={touched.lastName && Boolean(errors.lastName)}
                  helperText={touched.lastName && errors.lastName}
                  disabled={isSubmitting}
                />
                <Field
                  as={TextField}
                  name="username"
                  label="Username"
                  variant="standard"
                  fullWidth
                  sx={{ mb: 2 }}
                  error={touched.username && Boolean(errors.username)}
                  helperText={touched.username && errors.username}
                  disabled={isSubmitting}
                />
                <Field
                  as={TextField}
                  name="email"
                  label="E-mail Address"
                  variant="standard"
                  fullWidth
                  sx={{ mb: 2 }}
                  error={touched.email && Boolean(errors.email)}
                  helperText={touched.email && errors.email}
                  disabled={isSubmitting}
                />
                <Field
                  as={TextField}
                  name="password"
                  label="Password"
                  type="password"
                  variant="standard"
                  fullWidth
                  sx={{ mb: 2 }}
                  error={touched.password && Boolean(errors.password)}
                  helperText={touched.password && errors.password}
                  disabled={isSubmitting}
                />
                <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                  Password must be at least 8 characters long and include:
                  <ul style={{ marginTop: 4, marginBottom: 4, paddingLeft: 20 }}>
                    <li>One uppercase letter</li>
                    <li>One lowercase letter</li>
                    <li>One number</li>
                    <li>One special character (!@#$%^&*()-_=)</li>
                  </ul>
                </Typography>
                <Field
                  as={TextField}
                  name="confirmPassword"
                  label="Confirm Password"
                  type="password"
                  variant="standard"
                  fullWidth
                  sx={{ mb: 2 }}
                  error={touched.confirmPassword && Boolean(errors.confirmPassword)}
                  helperText={touched.confirmPassword && errors.confirmPassword}
                  disabled={isSubmitting}
                />

                {errors.server && (
                  <Alert 
                    severity={errors.server.startsWith('success:') ? 'success' : 'error'} 
                    sx={{ mb: 2 }}
                  >
                    {errors.server.replace('success:', '')}
                  </Alert>
                )}

                <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
                  <Button 
                    type="submit"
                    variant="contained"
                    disabled={!isValid || !dirty || isSubmitting}
                  >
                    {isSubmitting ? 'Signing Up...' : 'Sign Up'}
                  </Button>
                </Box>
              </Form>
            )}
          </Formik>
        </Box>
      </Box>
    </LayoutDefault>
  );
}

export default RegisterPage;
