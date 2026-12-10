import { MediaImage } from "@greptile/ui";

export function GeneratedImage({ prompt, url }: { prompt: string; url?: string }) {
  return (
    <div className="aspect-16/9 w-full max-w-3xs overflow-hidden rounded-lg">
      <MediaImage alt={prompt} src={url} />
    </div>
  );
}
