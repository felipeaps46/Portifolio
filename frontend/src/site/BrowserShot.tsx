import { useEffect, useRef } from "react";
import { useMediaQuery } from "./hooks";

type Props = {
  src: string;
  alt: string;
  /** Texto da barra de endereço. */
  address: string;
  /** Gravação de um fluxo no app; toca no hover no lugar da rolagem da imagem. */
  flow?: { video: string; poster: string };
  /** Capa de uma tela só: não rola no hover. */
  still?: boolean;
  /** "card": janela sangrando para fora da capa quadrada; "full": janela inteira. */
  variant?: "card" | "full";
};

/**
 * Captura de página inteira dentro de uma janela de navegador.
 * Sem `flow`, a rolagem acontece no CSS: no hover (ou foco) a imagem desliza até o fim
 * da página e volta ao sair. Com `flow`, um vídeo curto toca enquanto o mouse está em cima.
 * Nada se move quando o usuário pede menos movimento.
 */
export function BrowserShot({ src, alt, address, flow, still = false, variant = "full" }: Props) {
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)");
  const root = useRef<HTMLSpanElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const playFlow = Boolean(flow) && !reduce;

  useEffect(() => {
    const v = video.current;
    const host = root.current?.closest<HTMLElement>(".card") ?? root.current;
    if (!playFlow || !v || !host) return;
    const start = () => { v.currentTime = 0; void v.play().catch(() => {}); };
    const stop = () => { v.pause(); v.currentTime = 0; };
    host.addEventListener("mouseenter", start);
    host.addEventListener("mouseleave", stop);
    host.addEventListener("focusin", start);
    host.addEventListener("focusout", stop);
    return () => {
      host.removeEventListener("mouseenter", start);
      host.removeEventListener("mouseleave", stop);
      host.removeEventListener("focusin", start);
      host.removeEventListener("focusout", stop);
    };
  }, [playFlow]);

  return (
    <span ref={root} className={`browser browser--${variant}${playFlow ? " browser--flow" : ""}${still ? " browser--still" : ""}`}>
      <span className="browser__win">
        <span className="browser__bar" aria-hidden="true">
          <span className="browser__dots"><i /><i /><i /></span>
          <span className="browser__url mono">{address}</span>
        </span>
        <span className="browser__view" data-cursor="media">
          {playFlow && flow ? (
            <video ref={video} src={flow.video} poster={flow.poster} muted loop playsInline preload="metadata" aria-label={alt} />
          ) : (
            <img src={src} alt={alt} loading="lazy" decoding="async" />
          )}
        </span>
      </span>
    </span>
  );
}
