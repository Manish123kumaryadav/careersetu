import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import toast from 'react-hot-toast';
import Logo from '../components/common/Logo';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { registerUser } from '../features/auth/authApi';

const schema = yup.object({
  firstName: yup.string().required('First name is required'),
  lastName: yup.string().required('Last name is required'),
  email: yup.string().email('Enter a valid email').required('Email is required'),
  password: yup.string().min(8, 'Minimum 8 characters').required('Password is required'),
  role: yup.string().oneOf(['candidate', 'recruiter']).required('Select your role'),
});

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema), defaultValues: { role: 'candidate' } });

  const onSubmit = async (values) => {
    try {
      setLoading(true);
      await registerUser(values);
      toast.success('Account created! Please check your email to verify.');
      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-muted px-4 py-10">
      <div className="w-full max-w-md card p-8">
        <Logo className="mb-6" />
        <h1 className="text-2xl font-bold text-slate-900">Create Account</h1>
        <p className="text-sm text-slate-500 mb-6">Join CareerSetu today</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Input label="First name" {...register('firstName')} error={errors.firstName?.message} />
            <Input label="Last name" {...register('lastName')} error={errors.lastName?.message} />
          </div>
          <Input
            label="Email address"
            placeholder="Enter your email"
            {...register('email')}
            error={errors.email?.message}
          />
          <Input
            label="Password"
            type="password"
            placeholder="Create a password"
            {...register('password')}
            error={errors.password?.message}
          />
          <div>
            <label className="label">I am a</label>
            <select className="input" {...register('role')}>
              <option value="candidate">Candidate — looking for jobs</option>
              <option value="recruiter">Recruiter — hiring talent</option>
            </select>
            {errors.role && <p className="field-error">{errors.role.message}</p>}
          </div>
          <Button type="submit" loading={loading} className="w-full">
            Sign up
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-primary-600 hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
