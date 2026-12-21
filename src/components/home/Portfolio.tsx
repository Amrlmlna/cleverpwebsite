import Image from "next/image";
import SnapMark from "./SnapMark";
import s from "./Portfolio.module.css";

export default function Portfolio({ pro }: { pro: boolean }) {
  return (
    <div data-reveal="portfolio" className={s.stage} data-pro={pro} aria-hidden="true">
      <div className={s.folder}>
        <div className={s.back} />
        <div className={s.papers}>
          <Image className={s.teal} src="/home/cv-teal.png" alt="" width={474} height={592} />
          <Image
            className={s.timeline}
            src="/home/cv-timeline.png"
            alt=""
            width={469}
            height={615}
          />
          <Image className={s.paper} src="/home/cv-paper.png" alt="" width={555} height={661} />
        </div>
        <div className={s.front}>
          <span>
            CleverCV <b key={String(pro)}>{pro ? "Pro" : "Gratis"}</b>
          </span>
          <SnapMark />
        </div>
      </div>
    </div>
  );
}
