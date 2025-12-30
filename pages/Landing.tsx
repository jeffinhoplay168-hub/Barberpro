
import React, { useState } from 'react';
import { UserRole } from '../types';
import { Button, Input } from '../components/ui';
import { Scissors, User, ArrowRight, ChevronLeft, Mail, Lock, Phone, ShieldCheck, KeyRound, CheckCircle2 } from 'lucide-react';

interface LandingProps {
  onLogin: (role: UserRole, data?: any) => void;
  onResetPassword: (role: UserRole, email: string, newPass: string) => boolean;
}

const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

const Landing: React.FC<LandingProps> = ({ onLogin, onResetPassword }) => {
  const [mode, setMode] = useState<'select' | 'auth' | 'forgot'>('select');
  const [authRole, setAuthRole] = useState<UserRole>(UserRole.CLIENT);
  const [authType, setAuthType] = useState<'login' | 'register'>('login');
  
  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [forgotStep, setForgotStep] = useState(1);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (authType === 'login') {
      if (!email || !password) {
        setError('Preencha email e senha.');
        return;
      }
      onLogin(authRole, { email, password, isRegister: false });
    } else {
      if (!name || !email || !password || !phone) {
        setError('Todos os campos são obrigatórios.');
        return;
      }
      onLogin(authRole, { name, email, phone, password, isRegister: true });
    }
  };

  const handleGoogleLogin = () => {
    setIsGoogleLoading(true);
    // Simulação de delay do SDK do Google
    setTimeout(() => {
      onLogin(authRole, { 
        email: `google_${authRole.toLowerCase()}@gmail.com`, 
        name: `Usuário Google ${authRole === UserRole.BARBER ? 'Pro' : ''}`,
        isGoogle: true 
      });
      setIsGoogleLoading(false);
    }, 1500);
  };

  const handleResetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (forgotStep === 1) {
      if (!email) {
        setError('Informe seu e-mail de cadastro.');
        return;
      }
      setForgotStep(2);
    } else {
      if (password !== confirmPassword) {
        setError('As senhas não coincidem.');
        return;
      }
      if (password.length < 4) {
        setError('A senha deve ter pelo menos 4 caracteres.');
        return;
      }
      
      const res = onResetPassword(authRole, email, password);
      if (res) {
        setSuccess('Senha atualizada com sucesso!');
        setTimeout(() => {
          setMode('auth');
          setAuthType('login');
          setSuccess('');
          setForgotStep(1);
        }, 2000);
      } else {
        setError('E-mail não encontrado no sistema.');
        setForgotStep(1);
      }
    }
  };

  const enterAuth = (role: UserRole) => {
    setAuthRole(role);
    setAuthType('login');
    setMode('auth');
    setError('');
    setForgotStep(1);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-dark-900 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1585747833259-aa520d481633?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20 pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-dark-900 via-dark-900/90 to-dark-900 pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center max-w-md w-full px-6 text-center animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="mb-8 p-4 rounded-full bg-gold-500/10 border border-gold-500/20 shadow-[0_0_30px_rgba(245,158,11,0.2)]">
           <Scissors className="w-16 h-16 text-gold-500" />
        </div>
        
        <h1 className="text-5xl font-bold text-white mb-2 tracking-tight">
          Barber<span className="text-gold-500">Pro</span>
        </h1>
        <p className="text-zinc-400 mb-8 text-lg">
          Excelência em gestão e estilo.<br/>Onde a tecnologia serve à tradição.
        </p>

        {mode === 'select' ? (
          <div className="grid gap-4 w-full animate-in fade-in">
            <Button 
              size="lg" 
              onClick={() => enterAuth(UserRole.CLIENT)}
              className="w-full text-lg h-14 group"
            >
              <User className="mr-2" size={20} /> Área do Cliente
              <ArrowRight className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" size={20} />
            </Button>
            
            <Button 
              variant="outline"
              size="lg" 
              onClick={() => enterAuth(UserRole.BARBER)}
              className="w-full text-lg h-14"
            >
              <ShieldCheck className="mr-2" size={20} /> Área do Barbeiro
            </Button>
          </div>
        ) : mode === 'auth' ? (
          <div className="w-full animate-in fade-in slide-in-from-right-8 duration-300">
            <div className="bg-dark-800/80 backdrop-blur border border-dark-700 p-6 rounded-2xl shadow-2xl">
              
              <h2 className="text-xl font-bold text-white mb-6 flex items-center justify-center gap-2">
                {authRole === UserRole.BARBER ? (
                  <><ShieldCheck className="text-gold-500" size={20} /> Painel Profissional</>
                ) : (
                  <><User className="text-gold-500" size={20} /> Acesso Cliente</>
                )}
              </h2>

              <div className="flex bg-dark-900 p-1 rounded-lg mb-6">
                <button 
                  onClick={() => { setAuthType('login'); setError(''); }} 
                  className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${authType === 'login' ? 'bg-gold-500 text-dark-900 shadow' : 'text-zinc-400 hover:text-white'}`}
                >
                  Entrar
                </button>
                <button 
                  onClick={() => { setAuthType('register'); setError(''); }} 
                  className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${authType === 'register' ? 'bg-gold-500 text-dark-900 shadow' : 'text-zinc-400 hover:text-white'}`}
                >
                  {authRole === UserRole.BARBER ? 'Novo Barbeiro' : 'Criar Conta'}
                </button>
              </div>

              <div className="space-y-4 mb-6">
                <button 
                  onClick={handleGoogleLogin}
                  disabled={isGoogleLoading}
                  className="w-full bg-white hover:bg-zinc-100 text-zinc-900 font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-3 transition-all active:scale-[0.98] disabled:opacity-70"
                >
                  {isGoogleLoading ? (
                    <div className="w-5 h-5 border-2 border-zinc-300 border-t-zinc-600 rounded-full animate-spin" />
                  ) : (
                    <GoogleIcon />
                  )}
                  {authType === 'login' ? 'Entrar com Google' : 'Cadastrar com Google'}
                </button>
                
                <div className="flex items-center gap-4 py-2">
                  <div className="flex-1 h-px bg-dark-700" />
                  <span className="text-xs text-zinc-600 font-bold uppercase tracking-widest">ou</span>
                  <div className="flex-1 h-px bg-dark-700" />
                </div>
              </div>

              <form onSubmit={handleAuthSubmit} className="space-y-4">
                 {authType === 'register' && (
                    <div className="space-y-4 animate-in fade-in">
                      <div className="relative">
                        <User className="absolute left-3 top-3.5 text-zinc-500" size={18} />
                        <Input 
                          placeholder="Nome Completo" 
                          className="pl-10"
                          value={name}
                          onChange={e => setName(e.target.value)}
                        />
                      </div>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3.5 text-zinc-500" size={18} />
                        <Input 
                          placeholder="Telefone / WhatsApp" 
                          className="pl-10"
                          value={phone}
                          onChange={e => setPhone(e.target.value)}
                        />
                      </div>
                    </div>
                 )}

                 <div className="relative">
                   <Mail className="absolute left-3 top-3.5 text-zinc-500" size={18} />
                   <Input 
                    type="email"
                    placeholder="E-mail" 
                    className="pl-10"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                  />
                 </div>
                 
                 <div className="relative">
                   <Lock className="absolute left-3 top-3.5 text-zinc-500" size={18} />
                   <Input 
                    type="password"
                    placeholder="Sua Senha" 
                    className="pl-10"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                  />
                 </div>

                 {authType === 'login' && (
                   <div className="flex justify-end">
                     <button 
                        type="button"
                        onClick={() => { setMode('forgot'); setError(''); }}
                        className="text-xs text-gold-500 hover:text-gold-400 font-medium"
                     >
                       Esqueci minha senha
                     </button>
                   </div>
                 )}

                 {error && <p className="text-red-500 text-sm text-center bg-red-500/10 p-2 rounded">{error}</p>}
                 
                 <Button size="lg" className="w-full h-12" type="submit">
                   {authType === 'login' ? 'Acessar Painel' : 'Finalizar Cadastro'}
                 </Button>
              </form>
            </div>
             
             <div className="mt-4">
               <Button variant="secondary" className="w-full bg-transparent hover:bg-dark-800 text-zinc-400 hover:text-white" onClick={() => setMode('select')} type="button">
                 <ChevronLeft size={18} /> Voltar
               </Button>
             </div>
          </div>
        ) : (
          <div className="w-full animate-in fade-in slide-in-from-left-8 duration-300">
             <div className="bg-dark-800/80 backdrop-blur border border-dark-700 p-6 rounded-2xl shadow-2xl">
                <h2 className="text-xl font-bold text-white mb-2 flex items-center justify-center gap-2">
                   <KeyRound className="text-gold-500" size={20} /> Recuperar Acesso
                </h2>
                <p className="text-zinc-500 text-sm mb-6">
                  {forgotStep === 1 
                    ? "Informe o e-mail associado à sua conta para redefinir sua senha."
                    : "Crie uma nova senha segura para sua conta."}
                </p>

                {success ? (
                  <div className="py-8 flex flex-col items-center gap-4 animate-in zoom-in">
                    <CheckCircle2 className="text-green-500" size={48} />
                    <p className="text-white font-bold">{success}</p>
                  </div>
                ) : (
                  <form onSubmit={handleResetSubmit} className="space-y-4 text-left">
                    {forgotStep === 1 ? (
                      <div className="relative">
                        <Mail className="absolute left-3 top-3.5 text-zinc-500" size={18} />
                        <Input 
                          type="email"
                          placeholder="E-mail cadastrado" 
                          className="pl-10"
                          value={email}
                          onChange={e => setEmail(e.target.value)}
                        />
                      </div>
                    ) : (
                      <>
                        <div className="relative">
                          <Lock className="absolute left-3 top-3.5 text-zinc-500" size={18} />
                          <Input 
                            type="password"
                            placeholder="Nova Senha" 
                            className="pl-10"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                          />
                        </div>
                        <div className="relative">
                          <Lock className="absolute left-3 top-3.5 text-zinc-500" size={18} />
                          <Input 
                            type="password"
                            placeholder="Confirmar Nova Senha" 
                            className="pl-10"
                            value={confirmPassword}
                            onChange={e => setConfirmPassword(e.target.value)}
                          />
                        </div>
                      </>
                    )}

                    {error && <p className="text-red-500 text-sm text-center bg-red-500/10 p-2 rounded">{error}</p>}
                    
                    <Button size="lg" className="w-full h-12" type="submit">
                      {forgotStep === 1 ? 'Verificar E-mail' : 'Redefinir Senha'}
                    </Button>
                  </form>
                )}
             </div>

             <div className="mt-4">
               <Button 
                variant="secondary" 
                className="w-full bg-transparent hover:bg-dark-800 text-zinc-400 hover:text-white" 
                onClick={() => { setMode('auth'); setForgotStep(1); setError(''); }} 
                type="button"
               >
                 <ChevronLeft size={18} /> Voltar para o Login
               </Button>
             </div>
          </div>
        )}

        <p className="mt-8 text-xs text-zinc-600">
          © 2024 BarberPro System. Todos os direitos reservados.
        </p>
      </div>
    </div>
  );
};

export default Landing;
