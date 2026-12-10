export type PetKind = "guinea-pig" | "hamster" | "rabbit";

type PetArtProps = {
  animal: PetKind;
  className?: string;
  label?: string;
};

export function PetArt({ animal, className = "", label }: PetArtProps) {
  const isDecorative = !label;

  return (
    <svg
      aria-hidden={isDecorative}
      aria-label={label}
      className={`pet-art pet-art-${animal} ${className}`}
      role={isDecorative ? undefined : "img"}
      viewBox="0 0 180 180"
    >
      <ellipse className="pet-shadow" cx="90" cy="151" rx="48" ry="9" />
      {animal === "rabbit" ? (
        <>
          <ellipse className="pet-ear" cx="64" cy="43" rx="16" ry="43" transform="rotate(-10 64 43)" />
          <ellipse className="pet-ear-inner" cx="64" cy="43" rx="7" ry="31" transform="rotate(-10 64 43)" />
          <ellipse className="pet-ear" cx="116" cy="43" rx="16" ry="43" transform="rotate(12 116 43)" />
          <ellipse className="pet-ear-inner" cx="116" cy="43" rx="7" ry="31" transform="rotate(12 116 43)" />
          <ellipse className="pet-body" cx="90" cy="111" rx="52" ry="47" />
          <ellipse className="pet-belly" cx="92" cy="125" rx="29" ry="27" />
          <ellipse className="pet-cheek" cx="60" cy="111" rx="12" ry="8" />
          <ellipse className="pet-cheek" cx="120" cy="111" rx="12" ry="8" />
          <circle className="pet-eye" cx="73" cy="93" r="3.5" />
          <circle className="pet-eye" cx="107" cy="93" r="3.5" />
          <ellipse className="pet-nose" cx="90" cy="106" rx="5" ry="4" />
          <path className="pet-smile" d="M90 110v5m0 0c-4 5-9 5-12 1m12-1c4 5 9 5 12 1" />
        </>
      ) : animal === "hamster" ? (
        <>
          <circle className="pet-ear" cx="53" cy="67" r="20" />
          <circle className="pet-ear-inner" cx="53" cy="67" r="10" />
          <circle className="pet-ear" cx="127" cy="67" r="20" />
          <circle className="pet-ear-inner" cx="127" cy="67" r="10" />
          <ellipse className="pet-body" cx="90" cy="106" rx="52" ry="47" />
          <ellipse className="pet-belly" cx="90" cy="123" rx="31" ry="27" />
          <ellipse className="pet-cheek" cx="58" cy="108" rx="15" ry="12" />
          <ellipse className="pet-cheek" cx="122" cy="108" rx="15" ry="12" />
          <circle className="pet-eye" cx="72" cy="91" r="3.5" />
          <circle className="pet-eye" cx="108" cy="91" r="3.5" />
          <ellipse className="pet-nose" cx="90" cy="104" rx="5" ry="4" />
          <path className="pet-smile" d="M90 108v5m0 0c-4 5-9 5-12 1m12-1c4 5 9 5 12 1" />
        </>
      ) : (
        <>
          <ellipse className="pet-ear" cx="45" cy="77" rx="16" ry="24" transform="rotate(-25 45 77)" />
          <ellipse className="pet-ear-inner" cx="45" cy="77" rx="7" ry="14" transform="rotate(-25 45 77)" />
          <ellipse className="pet-ear" cx="135" cy="77" rx="16" ry="24" transform="rotate(25 135 77)" />
          <ellipse className="pet-ear-inner" cx="135" cy="77" rx="7" ry="14" transform="rotate(25 135 77)" />
          <ellipse className="pet-body" cx="90" cy="108" rx="58" ry="42" />
          <path className="pet-patch" d="M45 94c10-20 34-28 52-17 8 5 12 17 10 29-8 15-24 23-42 19-17-4-25-14-20-31Z" />
          <ellipse className="pet-cheek" cx="62" cy="111" rx="12" ry="8" />
          <ellipse className="pet-cheek" cx="118" cy="111" rx="12" ry="8" />
          <circle className="pet-eye" cx="73" cy="93" r="3.5" />
          <circle className="pet-eye" cx="108" cy="93" r="3.5" />
          <ellipse className="pet-nose" cx="90" cy="106" rx="5" ry="4" />
          <path className="pet-smile" d="M90 110v5m0 0c-4 5-9 5-12 1m12-1c4 5 9 5 12 1" />
          <path className="pet-whiskers" d="M48 104 31 100m17 14-18 4m102-14 17-4m-17 14 18 4" />
        </>
      )}
      <circle className="pet-sparkle" cx="30" cy="42" r="3" />
      <path className="pet-sparkle" d="m147 37 2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" />
    </svg>
  );
}