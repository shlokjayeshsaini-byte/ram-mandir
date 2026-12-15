import type { ReactNode } from "react";

/** The stepped arch painted on the front of the mandir. It frames murtis only. */
export function ArchDefs() {
  return (
    <svg width="0" height="0" className="defs" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="arch" clipPathUnits="objectBoundingBox">
          <path d="M0 1V.3H.06V.215H.14V.15H.23V.095H.33V.06Q.42 .055 .46 .025Q.485 .01 .5 0Q.515 .01 .54 .025Q.58 .055 .67 .06V.095H.77V.15H.86V.215H.94V.3H1V1Z" />
        </clipPath>
        <clipPath id="arch-wide" clipPathUnits="objectBoundingBox">
          <path d="M0 1V.2H.04V.14H.1V.095H.18V.06H.29V.04Q.41 .036 .455 .018Q.485 .008 .5 0Q.515 .008 .545 .018Q.59 .036 .71 .04V.06H.82V.095H.9V.14H.96V.2H1V1Z" />
        </clipPath>
      </defs>
    </svg>
  );
}
export function Arch({ wide, children }: { wide?: boolean; children: ReactNode }) {
  return <span className={wide ? "arch arch-wide" : "arch"}><span>{children}</span></span>;
}
/** A row of the same arches, as on the facade. */
export function ArchRow() {
  return (
    <svg className="arch-row" aria-hidden="true" focusable="false" height="56">
      <defs><pattern id="arch-row" width="120" height="56" patternUnits="userSpaceOnUse" x="0"><path d="M0 56V34H10V24H22V15H34V8Q52 8 60 0Q68 8 86 8V15H98V24H110V34H120V56Z" fill="#6e1e32" /></pattern></defs>
      <rect width="100%" height="57" fill="url(#arch-row)" />
    </svg>
  );
}
