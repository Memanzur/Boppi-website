import { Shield, Mail, Github, Package } from "lucide-react";
import { LINKS, SCAN_VERSION } from "@/lib/links";

const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-border/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10">
          <a
            href={LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-4 rounded-xl bg-card/50 backdrop-blur-sm border border-primary/10 hover:border-primary/30 transition-colors"
          >
            <div className="p-2 rounded-lg bg-primary/10">
              <Github className="w-4 h-4 text-primary" />
            </div>
            <div>
              <div className="text-sm font-semibold">Source on GitHub</div>
              <div className="text-xs text-muted-foreground">Scanner, engine, and tests</div>
            </div>
          </a>
          <a
            href={LINKS.npm}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-4 rounded-xl bg-card/50 backdrop-blur-sm border border-primary/10 hover:border-primary/30 transition-colors"
          >
            <div className="p-2 rounded-lg bg-primary/10">
              <Package className="w-4 h-4 text-primary" />
            </div>
            <div>
              <div className="text-sm font-semibold">boppi on npm</div>
              <div className="text-xs text-muted-foreground">npx @boppi/cli scan</div>
            </div>
          </a>
          <a
            href={LINKS.contact}
            className="flex items-center gap-3 p-4 rounded-xl bg-card/50 backdrop-blur-sm border border-primary/10 hover:border-primary/30 transition-colors"
          >
            <div className="p-2 rounded-lg bg-primary/10">
              <Mail className="w-4 h-4 text-primary" />
            </div>
            <div>
              <div className="text-sm font-semibold">Email us</div>
              <div className="text-xs text-muted-foreground">{LINKS.email}</div>
            </div>
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-2 md:col-span-1 space-y-4">
            <div className="flex items-center gap-2">
              <picture>
                <source srcSet="/boppi-mark.webp" type="image/webp" />
                <img src="/boppi-mark.png" alt="" width={32} height={32} decoding="async" loading="lazy" className="w-8 h-8" />
              </picture>
            <span className="text-xl font-semibold tracking-tight">boppi</span>
            </div>
            <p className="text-sm text-muted-foreground">
              AI security and access control for people and teams. Know what your AI can access. Stay in control.
            </p>
          </div>

          <div>
            <h2 className="font-semibold mb-4">Product</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><a href={LINKS.extension} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Chrome extension</a></li>
              <li><a href={LINKS.signup} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Sign up</a></li>
              <li><a href={LINKS.app} className="hover:text-primary transition-colors">Sign in</a></li>
              <li><a href="/#paths" className="hover:text-primary transition-colors">Risk model</a></li>
              <li><a href="/#features" className="hover:text-primary transition-colors">What it tells you</a></li>
              <li><a href="/#how-it-works" className="hover:text-primary transition-colors">How it works</a></li>
              <li><a href="/#platform" className="hover:text-primary transition-colors">Platform</a></li>
              <li><a href="/#pricing" className="hover:text-primary transition-colors">Get started</a></li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold mb-4">Open source</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">GitHub</a></li>
              <li><a href={LINKS.npm} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">npm</a></li>
              <li><a href={LINKS.issues} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Report an issue</a></li>
              <li><a href={LINKS.contact} className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold mb-4">Legal</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="/terms" className="hover:text-primary transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <div className="flex flex-col md:flex-row md:items-center md:gap-3 text-center md:text-left">
            <p>© 2026 Boppi. Built by Melody in Utah.</p>
            <span className="hidden md:inline opacity-40">·</span>
            <p className="font-mono text-xs text-muted-foreground">boppi scan {SCAN_VERSION} · October 2026</p>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-success" />
            <span>Cloud control plane · Sharing is optional</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
