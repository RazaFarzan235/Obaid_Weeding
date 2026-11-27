import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { theme } from '../data/theme';

const { accent, textColor, textShadow } = theme.welcome;

function Divider() {
  return (
    <div className="flex items-center justify-center gap-3 my-4">
      <div className="h-px w-20" style={{ background: `linear-gradient(to right, transparent, ${accent})` }} />
      <Heart size={14} style={{ color: accent }} fill="currentColor" />
      <div className="h-px w-20" style={{ background: `linear-gradient(to left, transparent, ${accent})` }} />
    </div>
  );
}

/** Four-point sparkle used on the crescent mark and the divider under the Bismillah. */
function starPoints(cx, cy, outer, inner) {
  const points = [];
  for (let i = 0; i < 8; i += 1) {
    const radius = i % 2 === 0 ? outer : inner;
    const angle = (Math.PI / 4) * i - Math.PI / 2;
    points.push(`${cx + Math.cos(angle) * radius},${cy + Math.sin(angle) * radius}`);
  }
  return points.join(' ');
}

/** Gold crescent and stars, sitting above the Arabic the way a formal card does. */
function CrescentMark() {
  return (
    <svg
      viewBox="0 0 108 58"
      className="mx-auto block"
      style={{ width: 'clamp(4.25rem, 16vw, 5.75rem)', height: 'auto' }}
      aria-hidden
    >
      <defs>
        <linearGradient id="bismillah-gold" x1="20" y1="8" x2="70" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#efe2c2" />
          <stop offset="48%" stopColor={accent} />
          <stop offset="100%" stopColor="#8d7346" />
        </linearGradient>
        <mask id="bismillah-crescent">
          <rect width="108" height="58" fill="black" />
          <circle cx="40" cy="36" r="16.5" fill="white" />
          <circle cx="49.5" cy="32.5" r="13.6" fill="black" />
        </mask>
      </defs>
      <circle cx="40" cy="36" r="16.5" fill="url(#bismillah-gold)" mask="url(#bismillah-crescent)" />
      <polygon points={starPoints(74, 15, 5.4, 2.1)} fill="url(#bismillah-gold)" />
      <polygon points={starPoints(88, 26, 3.3, 1.25)} fill="url(#bismillah-gold)" />
    </svg>
  );
}

/** Thin gold rule with a small star, matching the line under the Bismillah. */
function StarDivider() {
  return (
    <div className="flex items-center justify-center gap-3 my-5" aria-hidden>
      <div className="h-px w-16" style={{ background: `linear-gradient(to right, transparent, ${accent})` }} />
      <svg width="12" height="12" viewBox="0 0 12 12" fill={accent}>
        <path d="M6 0 L7.1 4.9 L12 6 L7.1 7.1 L6 12 L4.9 7.1 L0 6 L4.9 4.9 Z" />
      </svg>
      <div className="h-px w-16" style={{ background: `linear-gradient(to left, transparent, ${accent})` }} />
    </div>
  );
}

/** One person's block: large script name, then "S/O - ..." / "D/O - ..." and an optional address line. */
function Person({ name, relation, residence }) {
  return (
    <div>
      <h2
        className="font-dancing leading-tight break-words"
        style={{ color: textColor, textShadow, fontSize: 'clamp(2.5rem, 12vw, 4.5rem)' }}
      >
        {name}
      </h2>
      <p
        className="font-calligraphic text-base md:text-lg tracking-[0.06em] mt-1"
        style={{ color: textColor, opacity: 0.85 }}
      >
        {relation}
      </p>
      {residence ? (
        <p
          className="font-calligraphic text-sm md:text-base mt-1 px-2 whitespace-pre-line"
          style={{ color: textColor, opacity: 0.7 }}
        >
          Resi: {residence}
        </p>
      ) : null}
    </div>
  );
}

/**
 * "In loving memory of ..." card shown between the opening envelope and the welcome message.
 * It sits on the same paper artwork as the welcome message (the artwork starts at the top of this block).
 */
export default function FamilyIntro({ data }) {
  const { bismillah, bismillahTranslation, memoryTitle, memoryNames, groom, bride } = data;

  return (
    <motion.section
      className="relative px-10 md:px-14 overflow-hidden"
      style={{ paddingTop: 'clamp(7rem, 12vw, 8rem)' }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9 }}
    >
      <div className="max-w-2xl mx-auto text-center relative">
        {bismillah || bismillahTranslation ? (
          <div className="mb-1">
            <CrescentMark />
            {bismillah ? (
              <p
                dir="rtl"
                lang="ar"
                className="mt-1"
                style={{
                  fontFamily: "'Amiri', serif",
                  fontWeight: 700,
                  fontSize: 'clamp(1.75rem, 9.6vw, 2.9rem)',
                  lineHeight: 1.85,
                  color: textColor,
                  textShadow,
                }}
              >
                {bismillah}
              </p>
            ) : null}
            {bismillahTranslation ? (
              <p
                className="font-calligraphic italic text-sm md:text-base leading-relaxed mt-1"
                style={{ color: textColor, opacity: 0.72 }}
              >
                {bismillahTranslation}
              </p>
            ) : null}
          </div>
        ) : null}
        {bismillah || bismillahTranslation ? <StarDivider /> : null}

        <p
          className="font-calligraphic text-sm md:text-base uppercase tracking-[0.25em] mb-4"
          style={{ color: accent }}
        >
          {memoryTitle}
        </p>
        <p
          className="font-calligraphic text-xl md:text-2xl leading-relaxed whitespace-pre-line"
          style={{ color: textColor, textShadow }}
        >
          {memoryNames}
        </p>

        <Divider />

        <Person name={groom.name} relation={groom.relation} residence={groom.residence} />

        <p className="font-dancing text-4xl md:text-5xl my-1" style={{ color: accent }}>
          &amp;
        </p>

        <Person name={bride.name} relation={bride.relation} residence={bride.residence} />
      </div>
    </motion.section>
  );
}
