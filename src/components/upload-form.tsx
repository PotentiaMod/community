import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useQueryClient } from '@tanstack/react-query';
import { Upload, FileCode2, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import { z } from 'zod';
import { supabase } from '@/integrations/supabase/client';
import { useAccount } from './community-shell';
import { validUpload } from '@/lib/safety';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
const extensionStarter = `(function (Scratch) {\n  'use strict';\n  class MyExtension {\n    getInfo() {\n      return {\n        id: 'myextension',\n        name: 'My Extension',\n        blocks: [{\n          opcode: 'hello',\n          blockType: Scratch.BlockType.REPORTER,\n          text: 'hello world'\n        }]\n      };\n    }\n    hello() { return 'Hello, world!'; }\n  }\n  Scratch.extensions.register(new MyExtension());\n})(Scratch);`;
const modStarter = `// Your custom JavaScript mod\n// Review code before running it in a trusted environment.\nexport function setup() {\n  console.log('Hello, PotentiaMod!');\n}`;
const uploadSchema = z.object({ title: z.string().trim().min(1).max(100), description: z.string().max(5000), label: z.enum(['General', 'Teen', 'Horror']) });
export function UploadForm({ kind }: { kind: 'project' | 'extension' | 'mod' }) {
 const { user, ready, signIn } = useAccount(); const navigate = useNavigate(); const queryClient = useQueryClient();
 const [title,setTitle] = useState(''); const [description,setDescription] = useState(''); const [label,setLabel] = useState('General'); const [file,setFile] = useState<File | null>(null); const [busy,setBusy] = useState(false); const [mode,setMode] = useState('upload'); const [code,setCode] = useState(kind === 'extension' ? extensionStarter : modStarter);
 async function submit(event: React.FormEvent) {
  event.preventDefault(); if (!user) { signIn(); return; }
  const parsed = uploadSchema.safeParse({ title, description, label }); if (!parsed.success) { toast.error('Enter a title and choose a valid content label.'); return; }
  const source = mode === 'create' && kind !== 'project' ? new File([code], `${kind}.js`, { type:'text/javascript' }) : file;
  if (!source || !validUpload(kind,source.name,source.size)) { toast.error(kind === 'project' ? 'Choose a POT or SB3 file, up to 20 MB.' : 'Choose a JavaScript file, up to 20 MB.'); return; }
  setBusy(true); let path: string | null = null;
  try {
   const { data: verified, error: authError } = await supabase.auth.getUser(); if (authError || !verified.user) throw new Error('Please sign in again.');
   const ext = source.name.split('.').at(-1)?.toLowerCase() ?? 'js'; path = `${verified.user.id}/${crypto.randomUUID()}.${ext}`;
   const { error: uploadError } = await supabase.storage.from('community-files').upload(path,source,{ contentType: 'application/octet-stream' }); if (uploadError) throw new Error('Your file could not be uploaded. Please try again.');
   const { data: project,error } = await supabase.from('projects').insert({ ...parsed.data, owner_id: verified.user.id, kind, file_path:path,file_format:ext.toUpperCase(),cover:kind === 'project' ? 'cloud' : kind === 'extension' ? 'moon' : 'neon' }).select().single();
   if (error) throw new Error('Your creation could not be saved. Please try again.');
   await queryClient.invalidateQueries({ queryKey:['projects'] }); toast.success('Your creation is now shared!'); await navigate({ to:'/projects/$id',params:{ id:project.id } });
  } catch(error) { if(path) await supabase.storage.from('community-files').remove([path]); toast.error(error instanceof Error ? error.message : 'Could not share your creation.'); } finally { setBusy(false); }
 }
 if(!ready) return <p className="form-hint">Checking your account…</p>;
 if(!user) return <div className="signin-panel"><ShieldCheck className="text-primary"/><h2>A little sign-in. A lot of possibility.</h2><p>Sign in with Google or Lovable to upload and share your creations.</p><button className="primary-button" onClick={signIn}>Sign in to share</button></div>;
 return <form className="form-card" onSubmit={e => { void submit(e); }}>{kind !== 'project' && <div className="filter-tabs mb-6"><button type="button" className={mode === 'upload' ? 'selected' : ''} onClick={() => setMode('upload')}>Upload JavaScript</button><button type="button" className={mode === 'create' ? 'selected' : ''} onClick={() => setMode('create')}>Create with code</button></div>}<div className="form-field"><label htmlFor="creation-title">Title</label><input id="creation-title" required maxLength={100} placeholder="Give your creation a great name" value={title} onChange={e => setTitle(e.target.value)}/></div><div className="form-field"><label htmlFor="creation-description">Description</label><textarea id="creation-description" maxLength={5000} placeholder="What did you make? How should people use it?" value={description} onChange={e => setDescription(e.target.value)}/></div><div className="form-field"><label htmlFor="creation-label">Content label</label><Select value={label} onValueChange={setLabel}><SelectTrigger id="creation-label"><SelectValue/></SelectTrigger><SelectContent><SelectItem value="General">General</SelectItem><SelectItem value="Teen">Teen</SelectItem><SelectItem value="Horror">Horror</SelectItem></SelectContent></Select><p className="form-hint">Labels describe content. They are not age verification or access restrictions.</p></div>{mode === 'create' && kind !== 'project' ? <div className="form-field"><label htmlFor="source-code">JavaScript source</label><textarea className="code-editor" id="source-code" spellCheck={false} value={code} onChange={e => setCode(e.target.value)} maxLength={200000}/><p className="form-hint">Your code is saved as a .js file. Uploaded code is never executed on this website.</p></div> : <div className="form-field drop-zone">{kind === 'project' ? <Upload size={28}/> : <FileCode2 size={28}/>}<label htmlFor="creation-file">{file ? file.name : 'Choose your creation'}</label><p>{kind === 'project' ? 'POT and SB3 files' : 'JavaScript (.js) files'} · Up to 20 MB</p><input id="creation-file" type="file" accept={kind === 'project' ? '.pot,.sb3' : '.js'} onChange={e => setFile(e.target.files?.[0] ?? null)}/></div>}<button className="primary-button" disabled={busy} type="submit"><Upload size={16}/>{busy ? 'Sharing your creation…' : 'Publish creation'}</button><p className="form-hint">Share only files you have permission to distribute. Never include private keys or personal information.</p></form>;
}
