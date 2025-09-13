import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useRouter } from '../hooks/useRouter';
import { useNotification } from '../contexts/NotificationContext';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Separator } from '../components/ui/separator';
import { Checkbox } from '../components/ui/checkbox';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Eye, EyeOff, Mail, Lock, AlertCircle } from 'lucide-react';

export function LoginPage() {
  const { login, isLoading } = useAuth();
  const router = useRouter();
  const { showSuccess, showError } = useNotification();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      await login(formData.email, formData.password);
      showSuccess('Login successful!', 'Welcome back to GymPro');
      // Use setTimeout to ensure state updates are complete
      setTimeout(() => {
        router.push('/dashboard');
      }, 100);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Login failed';
      setError(errorMessage);
      showError('Login failed', errorMessage);
    }
  };

  const handleDemoLogin = async (role: 'admin' | 'trainer' | 'member') => {
    const demoCredentials = {
      admin: { email: 'admin@gymapp.com', password: 'password' },
      trainer: { email: 'trainer@gymapp.com', password: 'password' },
      member: { email: 'member@gymapp.com', password: 'password' }
    };

    setFormData({
      email: demoCredentials[role].email,
      password: demoCredentials[role].password,
      rememberMe: false
    });

    try {
      await login(demoCredentials[role].email, demoCredentials[role].password);
      showSuccess('Demo login successful!', `Logged in as ${role}`);
      // Use setTimeout to ensure state updates are complete
      setTimeout(() => {
        router.push('/dashboard');
      }, 100);
    } catch (err) {
      showError('Demo login failed', 'Please try again');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/50 p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Logo */}
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">G</span>
            </div>
            <span className="font-bold text-2xl">GymPro</span>
          </div>
          <p className="text-muted-foreground">Sign in to your account</p>
        </div>

        {/* Demo Accounts Alert */}
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            <strong>Demo Accounts:</strong> Use the buttons below to try different user roles or login with:
            <br />• admin@gymapp.com / password
            <br />• trainer@gymapp.com / password  
            <br />• member@gymapp.com / password
          </AlertDescription>
        </Alert>

        {/* Demo Login Buttons */}
        <div className="grid grid-cols-3 gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleDemoLogin('admin')}
            disabled={isLoading}
          >
            Admin Demo
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleDemoLogin('trainer')}
            disabled={isLoading}
          >
            Trainer Demo
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleDemoLogin('member')}
            disabled={isLoading}
          >
            Member Demo
          </Button>
        </div>

        <Separator className="my-6" />

        {/* Login Form */}
        <Card>
          <CardHeader>
            <CardTitle>Sign In</CardTitle>
            <CardDescription>
              Enter your credentials to access your account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="pl-10"
                    required
                    disabled={isLoading}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="pl-10 pr-10"
                    required
                    disabled={isLoading}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={isLoading}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <Eye className="h-4 w-4 text-muted-foreground" />
                    )}
                  </Button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="remember"
                    checked={formData.rememberMe}
                    onCheckedChange={(checked) => 
                      setFormData({ ...formData, rememberMe: checked as boolean })
                    }
                    disabled={isLoading}
                  />
                  <Label htmlFor="remember" className="text-sm font-normal cursor-pointer">
                    Remember me
                  </Label>
                </div>
                <Button
                  variant="link"
                  className="px-0 font-normal text-sm"
                  onClick={() => router.push('/forgot-password')}
                  disabled={isLoading}
                >
                  Forgot password?
                </Button>
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Signing in...</span>
                  </div>
                ) : (
                  'Sign In'
                )}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Don't have an account?{' '}
                <Button
                  variant="link"
                  className="px-0 font-normal"
                  onClick={() => router.push('/signup')}
                  disabled={isLoading}
                >
                  Sign up
                </Button>
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="text-center">
          <Button
            variant="link"
            onClick={() => router.push('/')}
            disabled={isLoading}
          >
            ← Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
}