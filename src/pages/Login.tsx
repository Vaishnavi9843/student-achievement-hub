import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GraduationCap, Users, Crown } from "lucide-react";
import logo from "@/pages/Login";

type UserRole = "student" | "mentor" | "hod" | null;
type AuthMode = "login" | "signup";

const Login = () => {
  const [selectedRole, setSelectedRole] = useState<UserRole>(null);
  const [authMode, setAuthMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const navigate = useNavigate();

  const roles = [
    {
      id: "student",
      title: "Student",
      description: "Access your courses, assignments and academic resources",
      icon: GraduationCap,
      color: "bg-blue-50 hover:bg-blue-100 border-blue-200",
      iconColor: "text-blue-600"
    },
    {
      id: "mentor",
      title: "Mentor", 
      description: "Guide students and manage mentoring activities",
      icon: Users,
      color: "bg-green-50 hover:bg-green-100 border-green-200",
      iconColor: "text-green-600"
    },
    {
      id: "hod",
      title: "Head of Department",
      description: "Oversee department operations and administration",
      icon: Crown,
      color: "bg-purple-50 hover:bg-purple-100 border-purple-200", 
      iconColor: "text-purple-600"
    }
  ];

  const handleRoleSelect = (roleId: string) => {
    setSelectedRole(roleId as UserRole);
  };

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Add actual authentication logic here
    // For signup, you would typically validate confirmPassword matches password
    if (authMode === "signup" && password !== confirmPassword) {
      alert("Passwords don't match!");
      return;
    }
    navigate("/dashboard");
  };

  const handleBackToRoles = () => {
    setSelectedRole(null);
    setAuthMode("login");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setFullName("");
  };

  const toggleAuthMode = () => {
    setAuthMode(authMode === "login" ? "signup" : "login");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setFullName("");
  };

  if (!selectedRole) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
        <div className="w-full max-w-4xl space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-3">
              <img src={"/logo-image.png"} alt="I2IT Logo" className="h-16 w-16" />
              <h1 className="text-4xl font-bold text-slate-800">I2IT Student Hub</h1>
            </div>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Welcome to the comprehensive platform for academic excellence. Select your role to continue.
            </p>
          </div>

          {/* Role Selection */}
          <div className="grid md:grid-cols-3 gap-6">
            {roles.map((role) => {
              const IconComponent = role.icon;
              return (
                <Card
                  key={role.id}
                  className={`cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-lg ${role.color}`}
                  onClick={() => handleRoleSelect(role.id)}
                >
                  <CardHeader className="text-center pb-4">
                    <div className="mx-auto w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center mb-4">
                      <IconComponent className={`h-8 w-8 ${role.iconColor}`} />
                    </div>
                    <CardTitle className="text-xl font-semibold">{role.title}</CardTitle>
                    <CardDescription className="text-sm text-slate-600 mt-2">
                      {role.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button className="w-full" size="lg">
                      Continue as {role.title}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  const currentRole = roles.find(role => role.id === selectedRole)!;
  const IconComponent = currentRole.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3">
            <img src={"/logo-image.png"} alt="I2IT Logo" className="h-12 w-12" />
            <h1 className="text-2xl font-bold text-slate-800">I2IT Student Hub</h1>
          </div>
        </div>

        {/* Login Form */}
        <Card className="shadow-lg">
          <CardHeader className="text-center space-y-4">
            <div className={`mx-auto w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center`}>
              <IconComponent className={`h-8 w-8 ${currentRole.iconColor}`} />
            </div>
            <div>
              <CardTitle className="text-xl font-semibold">
                {currentRole.title} {authMode === "login" ? "Login" : "Sign Up"}
              </CardTitle>
              <CardDescription className="text-sm text-slate-600 mt-2">
                {authMode === "login" 
                  ? `Sign in to access your ${currentRole.title.toLowerCase()} dashboard`
                  : `Create a new ${currentRole.title.toLowerCase()} account`
                }
              </CardDescription>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <form onSubmit={handleAuth} className="space-y-4">
              {authMode === "signup" && (
                <div className="space-y-2">
                  <Label htmlFor="fullName" className="text-sm font-medium">
                    Full Name
                  </Label>
                  <Input
                    id="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                    className="h-11"
                  />
                </div>
              )}
              
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-11"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-11"
                />
              </div>
              
              {authMode === "signup" && (
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-sm font-medium">
                    Confirm Password
                  </Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    className="h-11"
                  />
                </div>
              )}
              
              <Button type="submit" className="w-full h-11" size="lg">
                {authMode === "login" ? "Sign In to Dashboard" : "Create Account"}
              </Button>
            </form>
            
            <div className="text-center space-y-3">
              <Button
                variant="outline"
                onClick={toggleAuthMode}
                className="text-sm"
              >
                {authMode === "login" 
                  ? "Don't have an account? Sign Up" 
                  : "Already have an account? Sign In"
                }
              </Button>
              
              <Button
                variant="ghost"
                onClick={handleBackToRoles}
                className="text-sm text-slate-500 hover:text-slate-700"
              >
                ← Back to role selection
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;