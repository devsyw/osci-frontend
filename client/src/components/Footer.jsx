import { ArrowUp, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t py-12 px-8" data-testid="footer-main">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center justify-center gap-6">
          <Button
            variant="outline"
            size="icon"
            onClick={scrollToTop}
            className="rounded-full"
            data-testid="button-scroll-top"
          >
            <ArrowUp className="h-5 w-5" />
          </Button>

          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
              Made with <Heart className="h-4 w-4 text-destructive fill-destructive" /> using React
            </p>
            <p className="text-sm text-muted-foreground" data-testid="text-copyright">
              © 2025 서영우. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
