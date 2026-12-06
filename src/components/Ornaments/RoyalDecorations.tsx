import React from 'react';

type RoyalBackdropKind = 'botanical' | 'jaali' | 'mandala' | 'paisley';

interface RoyalBackdropProps {
  kind: RoyalBackdropKind;
  className?: string;
}

/** Static, hand-drawn artwork that adds structure behind section content. */
export const RoyalBackdrop: React.FC<RoyalBackdropProps> = ({ kind, className = '' }) => {
  if (kind === 'jaali') {
    return (
      <div
        aria-hidden="true"
        className={`royal-jaali-pattern pointer-events-none select-none ${className}`}
      />
    );
  }

  if (kind === 'mandala') {
    return (
      <svg
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
        viewBox="0 0 400 400"
        fill="none"
      >
        <g stroke="#B69A5B" strokeWidth="1.15">
          <circle cx="200" cy="200" r="184" />
          <circle cx="200" cy="200" r="168" strokeDasharray="2 7" />
          <circle cx="200" cy="200" r="128" />
          <circle cx="200" cy="200" r="112" strokeDasharray="1 6" />
          {Array.from({ length: 16 }, (_, i) => (
            <g key={i} transform={`rotate(${i * 22.5} 200 200)`}>
              <path d="M200 22C228 61 231 90 200 112C169 90 172 61 200 22Z" />
              <path d="M200 42C214 68 215 86 200 98C185 86 186 68 200 42Z" strokeOpacity=".6" />
              <circle cx="200" cy="14" r="2.5" fill="#B69A5B" fillOpacity=".52" stroke="none" />
            </g>
          ))}
          <path d="M200 142C216 168 232 184 258 200C232 216 216 232 200 258C184 232 168 216 142 200C168 184 184 168 200 142Z" />
          <circle cx="200" cy="200" r="28" />
          <circle cx="200" cy="200" r="7" fill="#B69A5B" fillOpacity=".35" />
        </g>
      </svg>
    );
  }

  if (kind === 'paisley') {
    return (
      <svg
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
        viewBox="0 0 280 380"
        fill="none"
      >
        <g stroke="#A98A50" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
          <path d="M139 358C178 324 224 295 235 238C248 170 211 92 154 34C159 97 109 108 72 162C24 232 60 322 139 358Z" />
          <path d="M139 337C167 303 201 274 210 231C221 178 196 123 160 78C160 125 121 148 93 188C52 248 82 307 139 337Z" />
          <path d="M146 315C157 275 193 249 192 209C191 170 161 135 130 119C137 163 97 188 91 224C85 263 109 294 146 315Z" />
          <path d="M143 296C164 271 174 245 171 220C168 194 153 175 133 161C137 190 114 212 111 235C108 260 122 281 143 296Z" />
          <path d="M139 358C120 331 107 301 112 267M139 337C158 293 175 251 168 206M128 307C101 291 86 267 84 238M180 285C200 264 208 242 207 216M112 252C132 243 146 227 151 206M111 186C125 177 136 164 139 148" />
          <path d="M113 320C88 320 73 306 70 282C94 282 109 296 113 320ZM166 307C190 307 205 293 207 269C184 269 170 284 166 307ZM93 251C68 251 53 235 53 212C76 214 91 228 93 251ZM189 231C212 228 225 212 222 190C200 194 187 210 189 231ZM111 175C91 169 82 153 88 133C107 140 116 155 111 175Z" />
          <circle cx="153" cy="72" r="9" />
          <circle cx="153" cy="72" r="3" fill="#A98A50" fillOpacity=".55" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      viewBox="0 0 260 320"
      fill="none"
    >
      <g stroke="#A98A50" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
        <path d="M129 309C115 267 151 234 132 198C113 162 144 127 132 95C124 74 124 54 137 30" />
        <path d="M131 208C105 199 88 178 82 153M132 173C156 166 174 147 182 124M130 132C105 120 93 102 92 81M133 97C153 89 165 74 168 54M127 245C101 237 81 220 67 198M136 260C159 248 178 230 190 208" />
        <path d="M83 154C61 157 50 147 44 131C64 127 77 134 83 154ZM182 124C203 128 215 119 222 103C203 98 189 105 182 124ZM92 82C72 84 61 75 56 59C75 56 87 64 92 82ZM168 54C187 59 200 51 206 36C188 29 175 38 168 54ZM67 198C47 202 35 193 29 177C48 171 62 180 67 198ZM190 208C211 212 224 204 231 188C212 181 198 190 190 208Z" />
        <path d="M121 65C104 57 100 42 107 26C123 34 129 47 121 65ZM141 91C157 80 160 65 151 50C136 59 132 74 141 91Z" />
        <path d="M107 26C108 13 120 8 131 15C142 22 138 36 121 44C104 38 98 31 107 26Z" />
        <path d="M121 44L108 26M121 44L131 15M121 44L138 31" strokeOpacity=".68" />
        <circle cx="132" cy="198" r="5" />
        <circle cx="132" cy="198" r="12" strokeDasharray="1 4" />
      </g>
    </svg>
  );
};

/** Pointed Mughal arch. The invitation variant uses one restrained outline. */
export const MughalArchFrame: React.FC<{
  className?: string;
  variant?: 'palace' | 'invitation';
}> = ({ className = '', variant = 'palace' }) => (
  <svg
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
    viewBox={variant === 'invitation' ? '0 0 400 700' : '0 0 400 600'}
    fill="none"
    preserveAspectRatio="none"
  >
    {variant === 'invitation' ? (
      <g stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M26 680V230C26 204 40 184 62 172C83 160 100 149 109 128C117 109 123 92 145 79C162 69 179 66 188 49C193 40 196 29 200 18C204 29 207 40 212 49C221 66 238 69 255 79C277 92 283 109 291 128C300 149 317 160 338 172C360 184 374 204 374 230V680Z" />
        <path d="M200 7C204 14 208 17 215 17C208 21 204 25 200 32C196 25 192 21 185 17C192 17 196 14 200 7Z" strokeWidth="1.05" />
        <circle cx="200" cy="19" r="2.2" fill="currentColor" />
        <path d="M33 266C43 257 53 255 64 260M367 266C357 257 347 255 336 260" strokeWidth="1" />
        <path d="M40 274C36 265 40 257 49 253C53 262 50 270 40 274ZM360 274C364 265 360 257 351 253C347 262 350 270 360 274Z" strokeWidth="1" />
        <path d="M33 344C45 336 54 336 64 342M367 344C355 336 346 336 336 342" strokeWidth="1" />
        <path d="M39 353C35 344 39 337 48 333C52 342 49 350 39 353ZM361 353C365 344 361 337 352 333C348 342 351 350 361 353Z" strokeWidth="1" />
        <path d="M28 620H49M351 620H372M28 632H43M357 632H372" strokeWidth="1" />
      </g>
    ) : (
    <g stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
      <path d="M24 582V220C24 184 42 158 72 145C94 136 107 118 115 95C124 68 148 50 174 44C187 40 193 27 200 14C207 27 213 40 226 44C252 50 276 68 285 95C293 118 306 136 328 145C358 158 376 184 376 220V582Z" />
      <path d="M40 574V222C40 192 54 174 82 159C106 146 119 128 128 101C137 76 158 61 179 57C191 54 196 42 200 34C204 42 209 54 221 57C242 61 263 76 272 101C281 128 294 146 318 159C346 174 360 192 360 222V574" />
      <path d="M56 566V224C56 204 68 189 94 174C120 158 134 137 142 109C150 88 165 77 183 72C192 69 197 62 200 54C203 62 208 69 217 72C235 77 250 88 258 109C266 137 280 158 306 174C332 189 344 204 344 224V566" strokeOpacity=".55" />
      <path d="M26 254H41M26 294H41M26 334H41M359 254H374M359 294H374M359 334H374" strokeOpacity=".6" />
      <path d="M62 166C73 148 83 137 99 130M338 166C327 148 317 137 301 130" />
      <path d="M77 157C70 141 75 127 90 121C96 137 91 150 77 157ZM323 157C330 141 325 127 310 121C304 137 309 150 323 157Z" />
      <path d="M84 177C98 172 108 162 111 149C96 150 86 160 84 177ZM316 177C302 172 292 162 289 149C304 150 314 160 316 177Z" />
      <path d="M183 43C183 30 190 21 200 14C210 21 217 30 217 43M192 46C192 36 195 29 200 24C205 29 208 36 208 46" />
      <circle cx="200" cy="20" r="3" fill="currentColor" />
      <path d="M40 530H55M345 530H360M40 546H55M345 546H360" strokeOpacity=".55" />
    </g>
    )}
  </svg>
);

/** Reusable engraved medallion for event numerals and the calendar action. */
export const RoyalMedallion: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => (
  <span
    aria-hidden="true"
    className={`royal-medallion relative inline-grid shrink-0 place-items-center rounded-full ${className}`}
  >
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 120 120" fill="none">
      <g stroke="currentColor" strokeWidth="1.1">
        <circle cx="60" cy="60" r="55" />
        <circle cx="60" cy="60" r="48" strokeDasharray="1 4" />
        {Array.from({ length: 8 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 45} 60 60)`}>
            <path d="M60 8C69 20 70 29 60 36C50 29 51 20 60 8Z" />
            <circle cx="60" cy="5" r="1.7" fill="currentColor" />
          </g>
        ))}
        <circle cx="60" cy="60" r="36" />
        <circle cx="60" cy="60" r="31" strokeDasharray="1 5" />
      </g>
    </svg>
    <span className="relative z-10">{children}</span>
  </span>
);

/** Fine engraved corner vine, mirrored to frame a card or monogram. */
export const RoyalCornerFlourishes: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
    {[
      'left-2 top-2',
      'right-2 top-2 -scale-x-100',
      'bottom-2 left-2 -scale-y-100',
      'bottom-2 right-2 -scale-x-100 -scale-y-100',
    ].map((position) => (
      <svg
        key={position}
        className={`absolute h-16 w-16 text-gold-antique/75 sm:h-[4.5rem] sm:w-[4.5rem] ${position}`}
        viewBox="0 0 100 100"
        fill="none"
      >
        <g stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 92H29C42 92 47 83 51 72C55 61 64 57 77 57H92V7" />
          <path d="M12 84C28 84 39 79 44 68C49 56 58 49 73 49H84V13" />
          <path d="M36 88C34 75 28 68 17 66C16 78 23 86 36 88ZM47 70C60 71 68 65 70 53C58 51 49 57 47 70ZM77 42C89 39 94 31 91 20C80 23 75 31 77 42Z" />
          <path d="M57 60C56 47 49 41 37 41C37 53 44 60 57 60ZM84 64C73 62 66 55 65 44C77 43 84 50 84 64Z" />
          <circle cx="42" cy="82" r="2" fill="currentColor" />
          <circle cx="76" cy="28" r="1.8" fill="currentColor" />
        </g>
      </svg>
    ))}
  </div>
);
