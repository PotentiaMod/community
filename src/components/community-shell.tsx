import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Link, useRouterState } from '@tanstack/react-router';
import { useQueryClient } from '@tanstack/react-query';
import { Compass, Puzzle, Code2, Upload, Sun, Moon, ArrowUpRight, Settings, LogOut, Menu, Zap } from 'lucide-react';
import type { User } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { lovable } from '@/integrations/lovable';
import { LovableMark } from '@lovable.dev/cloud-auth-js/react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { toast } from 'sonner';
const AccountContext = createContext<{ user: User | null; ready: boolean; signIn: () => void }>({ user: null, ready: false, signIn: () => {} });
export const useAccount = () => useContext(AccountContext);
function GoogleMark() { return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>; }
export function CommunityShell({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [login, setLogin] = useState(false);
  const [dark, setDark] = useState(false);
  const [menu, setMenu] = useState(false);
  const queryClient = useQueryClient();
  const pathname = useRouterState({ select: s => s.location.pathname });
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => { setUser(session?.user ?? null); setReady(true); void queryClient.invalidateQueries(); });
    supabase.auth.getUser().then(({ data }) => { setUser(data.user); setReady(true); }).catch(() => setReady(true));
    const theme = localStorage.getItem('potentia-theme') === 'dark';
    setDark(theme); document.documentElement.classList.toggle('dark', theme);
    return () => subscription.unsubscribe();
  }, [queryClient]);
  async function oauth(provider: 'google' | 'lovable') {
    try { const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: window.location.origin }); if (result.error) toast.error(result.error.message); else if (!result.redirected) setLogin(false); } catch { toast.error('Sign-in could not start. Please try again.'); }
  }
  function toggleTheme() { const next = !dark; setDark(next); document.documentElement.classList.toggle('dark', next); localStorage.setItem('potentia-theme', next ? 'dark' : 'light'); }
  return <AccountContext.Provider value={{ user, ready, signIn: () => setLogin(true) }}><header className="site-header"><Link to="/" className="brand"><span className="brand-icon"><Zap size={23} fill="currentColor" /></span>Potentia<span className="text-primary">Mod</span></Link><nav className={menu ? 'main-nav menu-open' : 'main-nav'}><Link to="/" className={pathname === '/' ? 'active' : ''}><Compass size={17}/>Explore</Link><Link to="/extensions" className={pathname === '/extensions' ? 'active' : ''}><Puzzle size={17}/>Extensions</Link><Link to="/mods" className={pathname === '/mods' ? 'active' : ''}><Code2 size={17}/>JavaScript Mods</Link></nav><div className="header-actions"><button className="icon-button" onClick={toggleTheme} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>{dark ? <Sun size={19}/> : <Moon size={19}/>}</button><span className="header-divider"/>{user ? <><Link to="/settings" className="icon-button" aria-label="Account settings"><Settings size={19}/></Link><button className="icon-button" aria-label="Sign out" onClick={() => { supabase.auth.signOut().catch(() => toast.error('Could not sign out.')); }}><LogOut size={18}/></button></> : <button className="login-button" onClick={() => setLogin(true)}>Log in</button>}<Link to="/upload" className="primary-button header-upload"><Upload size={16}/>Upload project</Link><button className="icon-button mobile-menu" aria-label="Toggle navigation" onClick={() => setMenu(!menu)}><Menu/></button></div></header>{ready && <span className="sr-only" data-testid="account-ready">Community ready</span>}<main>{children}</main><footer className="site-footer"><Link to="/" className="brand footer-brand"><span className="brand-icon"><Zap size={19} fill="currentColor"/></span>PotentiaMod</Link><p>A little imagination. Unlimited possibilities.</p><span>Made for creators, by creators. <ArrowUpRight size={14}/></span></footer><Dialog open={login} onOpenChange={setLogin}><DialogContent className="rounded-2xl"><DialogTitle className="text-2xl">Welcome to PotentiaMod</DialogTitle><DialogDescription>Sign in to share your creations and manage your safety settings. No public profile data is stored.</DialogDescription><Button variant="outline" className="google-button h-11" onClick={() => { void oauth('google'); }}><GoogleMark/>Continue with Google</Button><Button variant="outline" className="h-11" onClick={() => { void oauth('lovable'); }}><LovableMark/>Continue with Lovable</Button><p className="text-sm text-muted-foreground">Discord and GitHub sign-in are not supported by Lovable Cloud.</p></DialogContent></Dialog></AccountContext.Provider>;
}
