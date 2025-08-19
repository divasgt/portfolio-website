export default function SpotifyPlayer({src}) {
  return (
    <iframe data-testid="embed-iframe" src={src} width="100%" height="100%" frameBorder="0" allowFullScreen allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
  )
}