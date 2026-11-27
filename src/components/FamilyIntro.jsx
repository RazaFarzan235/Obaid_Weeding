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
        {bismillah ? (
          <p
            dir="rtl"
            lang="ar"
            className="mb-1"
            style={{
              fontFamily: "'Aref Ruqaa', 'Amiri', serif",
              fontWeight: 700,
              fontSize: 'clamp(2rem, 10.5vw, 3.25rem)',
              lineHeight: 1.9,
              color: accent,
              textShadow,
            }}
          >
            {bismillah}
          </p>
        ) : null}
        {bismillahTranslation ? (
          <p
            className="font-calligraphic italic text-base md:text-lg leading-relaxed"
            style={{ color: textColor, opacity: 0.88 }}
          >
            {bismillahTranslation}
          </p>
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
