import { createFileRoute } from '@tanstack/react-router';
import { Upload } from 'lucide-react';
import { pageHead } from '@/lib/community';
import { UploadForm } from '@/components/upload-form';
export const Route = createFileRoute('/upload')({ head: () => pageHead('Share a project','Upload a Scratch project in POT or SB3 format to PotentiaMod.'), component: UploadPage });
function UploadPage() { return <div className="inner-page"><div className="eyebrow"><Upload size={14}/>MAKE SOMETHING. SHARE SOMETHING.</div><h1>Your imagination, shared.</h1><p className="page-intro">Give your Scratch creation a home. Upload a POT or SB3 file, add a content label, and let the community discover it.</p><UploadForm kind="project"/></div>; }
