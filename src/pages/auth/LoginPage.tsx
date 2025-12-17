import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2, Gavel } from 'lucide-react';
import danantaraLogo from '../../assets/LOGO DANANTARA PUTIH.png';
import hukumLogo from '../../assets/hukum-logo.png';
import ptpnLogo from '../../assets/LOGO HOLDING.png';
import bgImage from '../../assets/kebun sawit.jpg'; 

const loginSchema = z.object({
  email: z.string().email('Mohon masukkan email yang valid'),
  password: z.string().min(6, 'Password minimal 6 karakter'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const from = location.state?.from?.pathname || '/dashboard';

  const onSubmit = async (data: LoginFormValues) => {
    try {
      setError(null);
      await login({ email: data.email });
      navigate(from, { replace: true });
    } catch (err) {
      setError('Kredensial tidak valid. Coba admin@plantation.com');
    }
  };

  return (
    <div className="relative min-h-screen font-sans overflow-hidden flex flex-col items-center justify-center">
      
      <style>{`
        .animate-fade-in-up {
          animation: fadeInUp 1s cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      
      {/* BACKGROUND IMAGE - Static & Serious */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('${bgImage}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
         {/* Heavy Dark Overlay for Authority */}
         <div className="absolute inset-0 bg-[#0c1a15]/90 mix-blend-multiply" /> 
         <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* TOP HEADER - Logos Static */}
      
         <div className="relative z-25 w-full px-8 py-8 flex justify-between items-center">

          {/* Left: Danantara */}
          <div className="h-12 md:h-16 filter drop-shadow-md">
             <img src={danantaraLogo} alt="Danantara" className="h-full w-auto object-contain" /> 
          </div>
          
          {/* Right: PTPN */}
          <div className="h-12 md:h-16 filter drop-shadow-md">
             <img src={ptpnLogo} alt="PTPN" className="h-full w-auto object-contain" />
          </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-140px)]">
      
        {/* LEFT COLUMN - Assertive Typography */}
        <div className="hidden lg:flex flex-col justify-center h-[68vh] space-y-10 border-l-8 border-[#785C35] pl-10 ml-10">
               
               {/* Title Group */}
               <div>
                   <h1 className="text-8xl font-serif font-bold tracking-tight text-white drop-shadow-xl leading-none">
                       ONE
                   </h1>
                   <div>
                       <h1 className="text-8xl font-serif font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#785C35] via-[#FCF6BA] via-[#D4AF37] to-[#785C35] drop-shadow-xl leading-none bg-[length:200%_auto] animate-shine">
                           GUARD
                       </h1>
                   </div>
                   
                   <div className="mt-8 border-t-2 border-[#785C35] w-32" />
               </div>
               
               <div>
                   <p className="text-3xl font-serif text-[#EFEDE8] tracking-wider relative">
                       <span className="text-3xl text-[#EFEDE8] ">DIVISI HUBUNGAN</span> <br/>
                       KELEMBAGAAN DAN HUKUM
                   </p>
               </div>
        </div>

        {/* RIGHT COLUMN - Glass Card */}
        <div className="flex justify-center lg:justify-end animate-fade-in-up">
           
           {/* Transparent Glass Card - No Border */}
           <div className="w-full max-w-xl mr-auto -translate-x-12 bg-[#0A1A17]/60 p-12 shadow-2xl relative rounded-3xl">
                
                {/* Card Header */}
                <div className="text-center mb-10">
                    <div className="flex justify-center mb-6">
                        <div className="p-4 border border-[#785C35]/50 rounded-full bg-[#0c1a15]/50">
                            <img src={hukumLogo} alt="Lawyer Logo" className="h-16 w-auto object-contain brightness-0 invert" />
                        </div>
                    </div>

                    <h2 className="text-xl font-serif font-bold tracking-[0.2em] border-b border-[#785C35]/30 pb-4 inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#785C35] via-[#FCF6BA] to-[#785C35]">
                        LOGIN SYSTEM
                    </h2>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    
                    {/* EMAIL */}
                    <div className="space-y-2">
                        <label className="text-xs font-serif font-bold text-[#785C35] uppercase tracking-widest pl-1">
                            NIK
                        </label>
                        <input 
                            {...register('email')}
                            type="email" 
                            className="w-full bg-[#06130f]/50 border border-[#785C35] rounded-lg px-4 py-3 text-[#EFEDE8] placeholder-[#785C35]/50 focus:bg-black/50 focus:border-[#FCF6BA] focus:ring-1 focus:ring-[#FCF6BA] focus:outline-none transition-all font-serif"
                            placeholder="ex: 777777777777"
                        />
                        {errors.email && <p className="text-xs text-red-500 font-serif mt-1">{errors.email.message}</p>}
                    </div>

                    {/* PASSWORD */}
                    <div className="space-y-2">
                        <label className="text-xs font-serif font-bold text-[#785C35] uppercase tracking-widest pl-1">
                            KATA SANDI
                        </label>
                        <input 
                            {...register('password')}
                            type="password" 
                            className="w-full bg-[#06130f]/50 border border-[#785C35] rounded-lg px-4 py-3 text-[#EFEDE8] placeholder-[#785C35]/50 focus:bg-black/50 focus:border-[#FCF6BA] focus:ring-1 focus:ring-[#FCF6BA] focus:outline-none transition-all font-serif"
                            placeholder="••••••••"
                        />
                        {errors.password && <p className="text-xs text-red-500 font-serif mt-1">{errors.password.message}</p>}
                    </div>

                    {/* BUTTON */}
                    <div className="pt-8">
                        <button 
                            type="submit" 
                            disabled={isSubmitting}
                            className="w-full bg-gradient-to-r from-[#5C401E] via-[#E2C768] via-[#FCF6BA] via-[#E2C768] to-[#5C401E] hover:brightness-110 text-[#0a201b] rounded-lg px-6 py-4 font-serif font-bold tracking-[0.2em] transition-all duration-300 uppercase shadow-lg hover:shadow-[#785C35]/40 active:translate-y-0.5 bg-[length:200%_auto] animate-shine"
                        >
                            {isSubmitting ? (
                                <Loader2 className="h-5 w-5 animate-spin mx-auto text-[#0a201b]" />  
                            ) : (
                                "MASUK"
                            )}
                        </button>
                    </div>

                </form>
                
                <div className="text-center mt-8 border-t border-[#785C35]/20 pt-4">
                </div>
           </div>
        </div>

      </div>

      {/* Mobile Footer */}
      <div className="lg:hidden p-6 text-center text-white/50 text-xs relative z-20">
          Divisi Hubungan Kelembagaan & Hukum
      </div>
    </div>
  );
}
