import { Card } from '@/components/ui/card';

export default function EventCardSkeleton() {
    return (
        <Card className="flex animate-pulse flex-col gap-3 px-4 pb-4">
            <div className="flex gap-1.5">
                <div className="h-4 w-16 rounded-full bg-muted" />
                <div className="h-4 w-12 rounded-full bg-muted" />
            </div>
            <div className="space-y-2">
                <div className="h-5 w-3/4 rounded bg-muted" />
                <div className="h-4 w-full rounded bg-muted" />
                <div className="h-4 w-2/3 rounded bg-muted" />
            </div>
            <div className="mt-auto space-y-2">
                <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-muted" />
                    <div className="h-3 w-32 rounded bg-muted" />
                </div>
                <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-muted" />
                    <div className="h-3 w-24 rounded bg-muted" />
                </div>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-full bg-muted" />
                        <div className="h-3 w-16 rounded bg-muted" />
                    </div>
                    <div className="h-4 w-16 rounded-full bg-muted" />
                </div>
            </div>
        </Card>
    );
}
