import { ServerCrash, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ServerDownPage({ onRetry }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-8 bg-gradient-to-br from-muted/30 via-background to-muted/30">
      <div className="max-w-2xl mx-auto text-center space-y-8">
        <div className="relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
          </div>
          <div className="relative w-24 h-24 mx-auto rounded-full bg-muted flex items-center justify-center">
            <ServerCrash className="h-12 w-12 text-muted-foreground" />
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            서버가 실행중이지 않습니다
          </h1>
          <p className="text-lg text-muted-foreground max-w-lg mx-auto">
            백엔드 서버에 연결할 수 없습니다. 
            서버가 실행 중인지 확인해주세요.
          </p>
        </div>

        <div className="space-y-3 text-sm text-muted-foreground">
          <p className="font-mono bg-muted px-4 py-2 rounded-md inline-block">
            http://43.201.36.232:8080
          </p>
          <p className="text-xs">
            서버가 시작되면 자동으로 다시 시도하거나 아래 버튼을 클릭하세요.
          </p>
        </div>

        <Button
          size="lg"
          onClick={onRetry}
          className="gap-2"
          data-testid="button-retry"
        >
          <RefreshCw className="h-4 w-4" />
          다시 시도
        </Button>
      </div>
    </div>
  );
}
