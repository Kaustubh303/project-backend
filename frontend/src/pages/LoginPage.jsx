import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Activity, Shield, Stethoscope, UserRound, UserCog, Eye, EyeOff, ArrowRight } from "lucide-react";
import { toast } from "sonner";

const HERO_BG = "https://images.unsplash.com/photo-1776659959825-59d28b50dd65?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODF8MHwxfHNlYXJjaHwyfHxtb2Rlcm4lMjBob3NwaXRhbCUyMGJ1aWxkaW5nJTIwZXh0ZXJpb3J8ZW58MHx8fHwxNzc3MDI3NzE0fDA&ixlib=rb-4.1.0&q=85";

const ROLE_CARDS = [
  { role: "admin", label: "Admin", email: "admin@medivault.com", password: "admin123", icon: Shield, color: "from-emerald-500/20 to-emerald-500/0" },
  { role: "doctor", label: "Doctor", email: "doctor@medivault.com", password: "doctor123", icon: Stethoscope, color: "from-blue-500/20 to-blue-500/0" },
  { role: "receptionist", label: "Receptionist", email: "reception@medivault.com", password: "reception123", icon: UserCog, color: "from-amber-500/20 to-amber-500/0" },
  { role: "patient", label: "Patient", email: "patient@medivault.com", password: "patient123", icon: UserRound, color: "from-violet-500/20 to-violet-500/0" },
];

export default function LoginPage() {
  const { login, register, loginAs, loading } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);

  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regPassword, setRegPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const u = await login(email, password);
      toast.success(`Welcome, ${u.name.split(" ")[0]}!`);
      navigate(`/${u.role}`);
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!regName || !regEmail || !regPassword) {
      toast.error("Please fill all required fields");
      return;
    }
    const u = await register({ name: regName, email: regEmail, phone: regPhone, password: regPassword });
    toast.success(`Account created. Welcome, ${u.name.split(" ")[0]}!`);
    navigate("/patient");
  };

  const demoLogin = (card) => {
    setEmail(card.email);
    setPassword(card.password);
    const u = loginAs(card.role);
    toast.success(`Signed in as ${u.name}`);
    navigate(`/${u.role}`);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-background" data-testid="login-page">
      {/* Left hero */}
      <div className="relative hidden lg:flex lg:w-1/2 overflow-hidden">
        <img src={HERO_BG} alt="Hospital" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-slate-950/70 to-emerald-950/80" />
        <div className="absolute inset-0 dotted-grid opacity-[0.07]" />
        <div className="relative z-10 flex flex-col justify-between p-10 xl:p-14 w-full text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 ring-1 ring-emerald-400/40 flex items-center justify-center">
              <Activity className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <div className="font-display font-semibold tracking-tight">MediVault</div>
              <div className="text-[10px] tracking-[0.25em] uppercase text-emerald-300/80">Clinic Operating System</div>
            </div>
          </div>

          <div className="max-w-md space-y-6">
            <span className="inline-block label-eyebrow !text-emerald-300/90">Hospital Management · 2026</span>
            <h1 className="font-display text-4xl xl:text-5xl font-light tracking-tight leading-[1.05]">
              Care coordinated.<br />
              <span className="text-emerald-400">Operations, simplified.</span>
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              A unified workspace for administrators, doctors, receptionists, and patients. Appointments, prescriptions, queue flow, and analytics — in one quiet interface.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
              <div>
                <div className="font-display text-2xl font-light">12K+</div>
                <div className="text-[10px] tracking-[0.2em] uppercase text-slate-400">Patients Served</div>
              </div>
              <div>
                <div className="font-display text-2xl font-light">98.4%</div>
                <div className="text-[10px] tracking-[0.2em] uppercase text-slate-400">On-time Rate</div>
              </div>
              <div>
                <div className="font-display text-2xl font-light">4.9<span className="text-sm">/5</span></div>
                <div className="text-[10px] tracking-[0.2em] uppercase text-slate-400">Clinician Rating</div>
              </div>
            </div>
          </div>

          <div className="text-xs text-slate-400 flex items-center gap-4">
            <span>© 2026 MediVault</span>
            <span>Frontend demo</span>
          </div>
        </div>
      </div>

      {/* Right form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md space-y-8">
          <div className="lg:hidden flex items-center gap-2 justify-center">
            <div className="w-9 h-9 rounded-lg bg-primary/15 ring-1 ring-primary/30 flex items-center justify-center">
              <Activity className="w-4 h-4 text-primary" />
            </div>
            <span className="font-display font-semibold tracking-tight">MediVault</span>
          </div>

          <div>
            <span className="label-eyebrow">Sign in</span>
            <h2 className="font-display text-3xl sm:text-4xl font-light tracking-tight mt-2">
              Welcome back to your<br />clinic workspace.
            </h2>
          </div>

          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid grid-cols-2 mb-6">
              <TabsTrigger value="login" data-testid="tab-login">Sign In</TabsTrigger>
              <TabsTrigger value="register" data-testid="tab-register">Register (Patient)</TabsTrigger>
            </TabsList>

            <TabsContent value="login">
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="email" className="label-eyebrow">Email</Label>
                  <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@medivault.com" className="h-11" required data-testid="login-email" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="password" className="label-eyebrow">Password</Label>
                  <div className="relative">
                    <Input id="password" type={showPw ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="h-11 pr-10" required data-testid="login-password" />
                    <button type="button" onClick={() => setShowPw((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                      {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <Button type="submit" className="w-full h-11" disabled={loading} data-testid="login-submit">
                  {loading ? "Signing in..." : "Sign in"} <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </form>

              <div className="mt-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-px bg-border flex-1" />
                  <span className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground font-bold">Quick Demo Access</span>
                  <div className="h-px bg-border flex-1" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {ROLE_CARDS.map((c) => (
                    <button
                      key={c.role}
                      type="button"
                      onClick={() => demoLogin(c)}
                      className={`group relative overflow-hidden rounded-md border border-border p-3 text-left transition-all hover:border-primary/50 hover:-translate-y-0.5 hover:shadow-md bg-gradient-to-br ${c.color}`}
                      data-testid={`demo-${c.role}`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-md bg-background ring-1 ring-border flex items-center justify-center">
                          <c.icon className="w-4 h-4 text-primary" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-medium">{c.label}</div>
                          <div className="text-[10px] text-muted-foreground truncate mono">{c.email}</div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="register">
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="space-y-1.5">
                  <Label className="label-eyebrow">Full name</Label>
                  <Input value={regName} onChange={(e) => setRegName(e.target.value)} className="h-11" placeholder="Jane Doe" required data-testid="reg-name" />
                </div>
                <div className="space-y-1.5">
                  <Label className="label-eyebrow">Email</Label>
                  <Input type="email" value={regEmail} onChange={(e) => setRegEmail(e.target.value)} className="h-11" placeholder="jane@example.com" required data-testid="reg-email" />
                </div>
                <div className="space-y-1.5">
                  <Label className="label-eyebrow">Phone</Label>
                  <Input value={regPhone} onChange={(e) => setRegPhone(e.target.value)} className="h-11" placeholder="+1 415 555 0123" data-testid="reg-phone" />
                </div>
                <div className="space-y-1.5">
                  <Label className="label-eyebrow">Password</Label>
                  <Input type="password" value={regPassword} onChange={(e) => setRegPassword(e.target.value)} className="h-11" placeholder="••••••••" required data-testid="reg-password" />
                </div>
                <Button type="submit" className="w-full h-11" disabled={loading} data-testid="reg-submit">
                  Create patient account <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
