interface BrandLogoProps {
  compact?: boolean;
  dark?: boolean;
  size?: 'sm' | 'lg';
}

export function BrandLogo({ compact = false, dark = false, size = 'sm' }: BrandLogoProps) {
  const badgeSize =
    size === 'lg' ? 'h-24 w-24 sm:h-28 sm:w-28' : 'h-11 w-11 sm:h-12 sm:w-12';

  return (
    <span className="inline-flex items-center gap-2.5 sm:gap-3 select-none">
      <img
        src={`${import.meta.env.BASE_URL}images/sunleaf-logo.png`}
        alt="SUNLEAF FOOD INDUSTRIES — Be Delicious Every Moment"
        width={512}
        height={512}
        className={`${badgeSize} shrink-0 object-contain drop-shadow-sm`}
      />

      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            style={{ fontFamily: '"Cinzel", "Cormorant Garamond", Georgia, serif' }}
            className={`${
              size === 'lg' ? 'text-2xl sm:text-3xl' : 'text-[18px] sm:text-[21px]'
            } font-semibold uppercase tracking-[0.14em] ${
              dark ? 'text-cream' : 'text-[#133B22]'
            }`}
          >
            SUNLEAF
          </span>
          <span
            className={`mt-1 ${
              size === 'lg' ? 'text-[11px]' : 'text-[9px] sm:text-[10px]'
            } font-semibold uppercase tracking-[0.26em] ${
              dark ? 'text-sun' : 'text-[#B5842A]'
            }`}
          >
            FOOD INDUSTRIES
          </span>
        </span>
      )}
    </span>
  );
}
